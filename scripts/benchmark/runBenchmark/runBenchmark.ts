import { createHash } from 'node:crypto';
import { relative, sep } from 'node:path';
import { setTimeout } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';

import { build } from 'esbuild';
import type { Browser } from 'playwright';
import { chromium } from 'playwright';

import { configs } from '../../../src/configs';
import { buildFixture } from '../../../src/fixtures/buildFixture';

import { CONSTANTS } from './CONSTANTS';
import type { Sample } from './sample';

const { CSV_PATH, EXPECTED_ROWS_PATH, ORIGIN, SAMPLE_COUNT, SAMPLE_TIMEOUT_MS, SETUP_TIMEOUT_MS } = CONSTANTS;

type ResultEntry = Sample & { name: string; version: string };

interface BenchmarkRun {
    codeSha: string;
    entries: ResultEntry[];
    envSha: string;
    fixtureSha: string;
}

interface PackageRun {
    error?: string;
    name: string;
    samples: number[];
    version: string;
}

interface Asset {
    body: string;
    contentType: string;
}

export async function runBenchmark(): Promise<BenchmarkRun> {
    const { csv, expectedRows, fixtureSha } = buildFixture();
    const { assets, codeSha } = await bundle();
    assets.set('/', {
        body: '<!doctype html><script type="module" src="/sample.js"></script>',
        contentType: 'text/html; charset=utf-8',
    });
    assets.set(CSV_PATH, { body: csv, contentType: 'text/csv; charset=utf-8' });
    assets.set(EXPECTED_ROWS_PATH, { body: JSON.stringify(expectedRows), contentType: 'application/json' });

    const packages = configs.map(({ name, version }): PackageRun => ({ name, samples: [], version }));
    const { length } = packages;
    const browser = await chromium.launch({ args: ['--js-flags=--expose-gc'] });
    try {
        const envSha = sha(browser.version());
        for (let round = 0; round < SAMPLE_COUNT; round++) {
            for (let offset = 0; offset < length; offset++) {
                const current = packages[(round + offset) % length];
                const { error, name, samples } = current;
                if (error === undefined) {
                    const sample = await runSample(browser, assets, name);
                    if ('error' in sample) {
                        current.error = sample.error;
                    } else {
                        samples.push(sample.batchParseTime);
                    }
                }
            }
        }

        const entries = packages.map(({ error, name, samples, version }) =>
            error === undefined ? { batchParseTime: median(samples), name, version } : { error, name, version },
        );
        return { codeSha, entries, envSha, fixtureSha };
    } finally {
        await browser.close();
    }
}

async function bundle(): Promise<{ assets: Map<string, Asset>; codeSha: string }> {
    const outdir = fileURLToPath(new URL('./dist', import.meta.url));
    const { outputFiles } = await build({
        bundle: true,
        entryPoints: [
            { in: fileURLToPath(new URL('./prepareSample/prepareSample.ts', import.meta.url)), out: 'sample' },
            ...configs.map(({ connectorUrl, name }) => ({ in: fileURLToPath(connectorUrl), out: name })),
        ],
        format: 'esm',
        outdir,
        splitting: true,
        write: false,
    });

    const chunks = outputFiles.map(({ path, text }) => [`/${relative(outdir, path).split(sep).join('/')}`, text] as const);
    chunks.sort(([left], [right]) => left.localeCompare(right, 'en'));
    const assets = new Map(chunks.map(([path, body]) => [path, { body, contentType: 'text/javascript' }]));
    return { assets, codeSha: sha(JSON.stringify(chunks)) };
}

async function runSample(browser: Browser, assets: ReadonlyMap<string, Asset>, name: string): Promise<Sample> {
    const page = await browser.newPage();
    try {
        await page.route('**/*', async (route) => {
            const { origin, pathname } = new URL(route.request().url());
            const asset = origin === ORIGIN ? assets.get(pathname) : undefined;
            if (asset === undefined) {
                await route.abort();
                return;
            }
            await route.fulfill({
                ...asset,
                headers: {
                    'Cross-Origin-Embedder-Policy': 'require-corp',
                    'Cross-Origin-Opener-Policy': 'same-origin',
                },
            });
        });
        await page.goto(ORIGIN, { timeout: SETUP_TIMEOUT_MS });

        const run = await beforeDeadline(
            page.evaluateHandle(
                ({ connectorUrl, csvUrl, expectedRowsUrl }) => {
                    const { prepareSample } = window;
                    return prepareSample(connectorUrl, csvUrl, expectedRowsUrl);
                },
                {
                    connectorUrl: `/${name}.js`,
                    csvUrl: CSV_PATH,
                    expectedRowsUrl: EXPECTED_ROWS_PATH,
                },
            ),
            SETUP_TIMEOUT_MS,
            () => {
                throw new Error('Benchmark page setup timed out');
            },
        );

        let crashed = false;
        page.once('crash', () => {
            crashed = true;
        });
        try {
            return await beforeDeadline(
                run.evaluate((sample) => sample()),
                SAMPLE_TIMEOUT_MS,
                () => ({ error: 'timeout' }),
            );
        } catch (error) {
            if (crashed && browser.isConnected()) {
                return { error: 'renderer crashed' };
            }
            throw error;
        }
    } finally {
        await page.close();
    }
}

async function beforeDeadline<T>(operation: Promise<T>, timeoutMs: number, onTimeout: () => T): Promise<T> {
    const controller = new AbortController();
    const { signal } = controller;
    try {
        return await Promise.race([operation, setTimeout(timeoutMs, undefined, { signal }).then(onTimeout)]);
    } finally {
        controller.abort();
    }
}

function median(samples: number[]): number {
    samples.sort((left, right) => left - right);
    const { length } = samples;
    return (samples[Math.floor((length - 1) / 2)] + samples[Math.floor(length / 2)]) / 2;
}

function sha(value: string): string {
    return createHash('sha256').update(value).digest('hex').slice(0, 12);
}
