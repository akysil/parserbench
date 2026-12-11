import { setTimeout } from 'node:timers/promises';

import type { Browser } from 'playwright';

import type { Config } from '../configs/Config';
import type { buildFixture } from '../fixtures/buildFixture';
import type { Run } from '../results';
import { median } from '../results';
import { sha } from '../sha';

import { bundle } from './bundle';
import { CONSTANTS } from './CONSTANTS';
import type { Sample } from './sample';
import { schedule } from './schedule';

const { CSV_PATH, ORIGIN, PAGE_PATH, ROUNDS, ROWS_PATH, SAMPLE_TIMEOUT_MS } = CONSTANTS;
const HEADERS = { 'Cross-Origin-Embedder-Policy': 'require-corp', 'Cross-Origin-Opener-Policy': 'same-origin' };

type Asset = { body: string; contentType: string };

/**
 * Runs every config of the module at `configsUrl` on `fixture`. Package failures become entries;
 * harness and browser failures reject.
 */
export async function harness(browser: Browser, { configsUrl, fixture }: { configsUrl: URL; fixture: ReturnType<typeof buildFixture> }): Promise<Run> {
    const { configs } = (await import(configsUrl.href)) as { configs: readonly Config[] };
    const { codeSha, script } = await bundle(configsUrl);
    const { csv, expectedRows, fixtureSha } = fixture;
    const assets = new Map<string, Asset>([
        [`${ORIGIN}/`, { body: `<!doctype html><script type="module" src="${PAGE_PATH}"></script>`, contentType: 'text/html' }],
        [`${ORIGIN}${PAGE_PATH}`, { body: script, contentType: 'text/javascript' }],
        [`${ORIGIN}${CSV_PATH}`, { body: csv, contentType: 'text/csv' }],
        [`${ORIGIN}${ROWS_PATH}`, { body: JSON.stringify(expectedRows), contentType: 'application/json' }],
    ]);
    const outcomes = await schedule(
        configs.map(({ name }) => name),
        ROUNDS,
        (name) => runSample(browser, assets, name),
    );
    const entries = configs.map(({ name, version }, index) => {
        const outcome = outcomes[index];
        return 'error' in outcome ? { error: outcome.error, name, version } : { batchParseTime: median(outcome.samples), name, version };
    });
    return { codeSha, entries, envSha: sha(browser.version()), fixtureSha };
}

/** A renderer crash during the sample is the package's `crash`; any other failure rejects. */
async function runSample(browser: Browser, assets: ReadonlyMap<string, Asset>, name: string): Promise<Sample> {
    const page = await browser.newPage();
    const controller = new AbortController();
    const { signal } = controller;
    try {
        for (const [url, asset] of assets) {
            await page.route(url, (route) => route.fulfill({ ...asset, headers: HEADERS }));
        }
        await page.goto(`${ORIGIN}/`);
        await page.evaluate(`window.prepare(${JSON.stringify(name)})`);
        let crashed = false;
        page.once('crash', () => {
            crashed = true;
        });
        const timeout = setTimeout(SAMPLE_TIMEOUT_MS, { error: 'timeout' }, { signal });
        return await Promise.race([page.evaluate<Sample>('window.run()'), timeout]).catch((error: unknown) => {
            if (crashed) {
                return { error: 'crash' };
            }
            throw error;
        });
    } finally {
        controller.abort();
        await page.close();
    }
}
