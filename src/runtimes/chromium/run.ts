import { setTimeout } from 'node:timers/promises';

import { Browser } from 'playwright';

import { Failure } from '../../trial';

import { CONFIG } from './CONFIG';
import { CONSTANTS } from './CONSTANTS';
import { LABELS } from './LABELS';

const { RUN_TIMEOUT_MS } = CONFIG;
const { CRASH, HEADERS, ORIGIN, PAGE_HTML, PAGE_PATH, TIMEOUT } = CONSTANTS;
const { NOT_ISOLATED } = LABELS;

type Page = typeof globalThis & { entry: { run: (args: Record<string, unknown>) => unknown }; gc: () => void };

export async function run<R>({ args, browser, script }: { args: Record<string, unknown>; browser: Browser; script: string }): Promise<Failure | R> {
    const page = await browser.newPage();
    const controller = new AbortController();
    const { signal } = controller;
    try {
        await page.route(`${ORIGIN}/`, (route) => route.fulfill({ body: PAGE_HTML, contentType: 'text/html', headers: HEADERS }));
        await page.route(`${ORIGIN}${PAGE_PATH}`, (route) => route.fulfill({ body: script, contentType: 'text/javascript', headers: HEADERS }));
        await page.goto(`${ORIGIN}/`);
        let crashed = false;
        page.once('crash', () => (crashed = true));
        const timeout = setTimeout<Failure>(RUN_TIMEOUT_MS, { error: TIMEOUT }, { signal });
        const result = page.evaluate(
            ({ notIsolated, taskArgs }) => {
                const { crossOriginIsolated, entry, gc } = globalThis as Page;
                if (!crossOriginIsolated) throw new Error(notIsolated);
                gc();
                return entry.run(taskArgs) as R;
            },
            { notIsolated: NOT_ISOLATED, taskArgs: args },
        );
        return await Promise.race([result, timeout]).catch((error: unknown): Failure => {
            if (crashed) return { error: CRASH };
            throw error;
        });
    } finally {
        controller.abort();
        await page.close();
    }
}
