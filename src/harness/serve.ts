import { Page } from 'playwright';

import { Fixture } from '../fixture';

import { CONSTANTS } from './CONSTANTS';

const { CSV_PATH, HEADERS, ORIGIN, PAGE_HTML, PAGE_PATH, ROWS_PATH } = CONSTANTS;

/** Returns a loader that serves `script` and the fixture to a page, cross-origin isolated, and opens it. */
export function serve(script: string, { csv, expectedRows }: Pick<Fixture, 'csv' | 'expectedRows'>): (page: Page) => Promise<void> {
    const assets = [
        [`${ORIGIN}/`, { body: PAGE_HTML, contentType: 'text/html' }],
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
