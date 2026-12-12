import type { Page } from 'playwright';

import type { buildFixture } from '../fixtures/buildFixture';

import { CONSTANTS } from './CONSTANTS';

const { CSV_PATH, ORIGIN, PAGE_PATH, ROWS_PATH } = CONSTANTS;
const HEADERS = { 'Cross-Origin-Embedder-Policy': 'require-corp', 'Cross-Origin-Opener-Policy': 'same-origin' };

/** Returns a loader that serves `script` and the fixture to a page, cross-origin isolated, and opens it. */
export function serve(script: string, { csv, expectedRows }: Pick<ReturnType<typeof buildFixture>, 'csv' | 'expectedRows'>): (page: Page) => Promise<void> {
    const assets = [
        [`${ORIGIN}/`, { body: `<!doctype html><script type="module" src="${PAGE_PATH}"></script>`, contentType: 'text/html' }],
        [`${ORIGIN}${PAGE_PATH}`, { body: script, contentType: 'text/javascript' }],
        [`${ORIGIN}${CSV_PATH}`, { body: csv, contentType: 'text/csv' }],
        [`${ORIGIN}${ROWS_PATH}`, { body: JSON.stringify(expectedRows), contentType: 'application/json' }],
    ] as const;
    return async (page) => {
        for (const [url, asset] of assets) {
            await page.route(url, (route) => route.fulfill({ ...asset, headers: HEADERS }));
        }
        await page.goto(`${ORIGIN}/`);
    };
}
