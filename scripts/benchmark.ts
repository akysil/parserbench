import { existsSync, readFileSync, writeFileSync } from 'node:fs';

import { aggregate } from '../src/aggregate';
import { fixture } from '../src/fixture';
import { harness, launch } from '../src/harness';

const results = new URL('../results.json', import.meta.url);
const browser = await launch();
try {
    const run = await harness(browser, { configsUrl: new URL('../src/configs/index.ts', import.meta.url), fixture: fixture() });
    const previous: unknown = existsSync(results) ? JSON.parse(readFileSync(results, 'utf8')) : undefined;
    writeFileSync(results, `${JSON.stringify(aggregate(previous, run), null, 4)}\n`);
} finally {
    await browser.close();
}
