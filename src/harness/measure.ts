import { setTimeout } from 'node:timers/promises';

import type { Browser, Page } from 'playwright';

import { CONSTANTS } from './CONSTANTS';
import type { Sample } from './page';

const { SAMPLE_TIMEOUT_MS } = CONSTANTS;

/** Takes one sample of `name` in a fresh page. A renderer crash during the sample is the package's `crash`; any other failure rejects. */
export async function measure(browser: Browser, load: (page: Page) => Promise<void>, name: string): Promise<Sample> {
    const page = await browser.newPage();
    const controller = new AbortController();
    const { signal } = controller;
    try {
        await load(page);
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
