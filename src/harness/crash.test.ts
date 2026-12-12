import { harness } from './harness';
import { launch } from './launch';

// Running out of memory takes longer than the real timeout on some machines.
vi.mock('./CONFIG', async (importOriginal) => {
    const { CONFIG } = await importOriginal<typeof import('./CONFIG')>();
    return { CONFIG: { ...CONFIG, SAMPLE_TIMEOUT_MS: 60_000 } };
});

describe(harness, () => {
    it("records a renderer crash as the package's error", { timeout: 90_000 }, async () => {
        const browser = await launch();
        try {
            const { entries } = await harness(browser, {
                configsUrl: new URL('./stubs/crashes.browser.ts', import.meta.url),
                fixture: { csv: 'a\r\n', expectedRows: [['a']], fixtureSha: 'fixture' },
            });
            expect(entries).toEqual([{ error: 'crash', name: 'crashes', version: '1.0.0' }]);
        } finally {
            await browser.close();
        }
    });
});
