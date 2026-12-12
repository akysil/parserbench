import { setTimeout } from 'node:timers/promises';

import { Browser } from 'playwright';

import { harness } from './harness';
import { launch } from './launch';

const version = '1.0.0';
const fixture = {
    csv: 'a,b\r\n1,2\r\n',
    expectedRows: [
        ['a', 'b'],
        ['1', '2'],
    ],
    fixtureSha: 'fixture',
};
const sha = expect.stringMatching(/^[\da-f]{12}$/) as unknown;
let browser: Browser;

describe(harness, () => {
    beforeEach(async () => {
        browser = await launch();
    });

    afterEach(async () => {
        await browser.close();
    }, 30_000);

    it("reports each package's median or first error", { timeout: 60_000 }, async () => {
        const run = await harness(browser, { configsUrl: new URL('./stubs/stubs.browser.ts', import.meta.url), fixture });
        expect(run).toEqual({
            codeSha: sha,
            entries: [
                { batchParseTime: expect.any(Number) as unknown, name: 'passes', version },
                { error: 'throws: bad CSV', name: 'throws', version },
                { error: 'rows: expected 2, got 1', name: 'wrong', version },
                { error: 'timeout', name: 'hangs', version },
            ],
            envSha: sha,
            fixtureSha: 'fixture',
        });
    });

    it('rejects when the browser closes mid-sample', { timeout: 30_000 }, async () => {
        const run = harness(browser, { configsUrl: new URL('./stubs/hangs.browser.ts', import.meta.url), fixture });
        await Promise.all([expect(run).rejects.toThrow(), setTimeout(3_000).then(() => browser.close())]);
    });
});
