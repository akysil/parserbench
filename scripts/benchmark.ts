import { stdout } from 'node:process';

import { fixture } from '../src/fixture';
import { harness, launch } from '../src/harness';

const browser = await launch();
try {
    const run = await harness(browser, { configsUrl: new URL('../src/configs/index.ts', import.meta.url), fixture: fixture() });
    stdout.write(`${JSON.stringify(run, null, 4)}\n`);
} finally {
    await browser.close();
}
