import { existsSync, readFileSync, writeFileSync } from 'node:fs';

import { buildFixture } from '../src/fixtures/buildFixture';
import { harness, launch } from '../src/harness';
import { aggregate } from '../src/results';

const results = new URL('../results.json', import.meta.url);
const browser = await launch();
try {
    const run = await harness(browser, { configsUrl: new URL('../src/configs/index.ts', import.meta.url), fixture: buildFixture() });
    const previous: unknown = existsSync(results) ? JSON.parse(readFileSync(results, 'utf8')) : undefined;
    writeFileSync(results, `${JSON.stringify(aggregate(previous, run), null, 4)}\n`);
} finally {
    await browser.close();
}
