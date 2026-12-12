import { stdout } from 'node:process';

import { buildFixture } from '../src/fixtures/buildFixture';
import { harness, launch } from '../src/harness';

const browser = await launch();
try {
    const run = await harness(browser, { configsUrl: new URL('../src/configs/index.ts', import.meta.url), fixture: buildFixture() });
    stdout.write(`${JSON.stringify(run, null, 4)}\n`);
} finally {
    await browser.close();
}
