import { median } from 'd3-array';
import { zipWith } from 'lodash-es';
import type { Browser } from 'playwright';

import type { Config } from '../configs/Config';
import type { buildFixture } from '../fixtures/buildFixture';
import type { Run } from '../results';
import { sha } from '../sha';

import { bundle } from './bundle';
import { CONSTANTS } from './CONSTANTS';
import { measure } from './measure';
import { schedule } from './schedule';
import { serve } from './serve';

const { ROUNDS } = CONSTANTS;

/**
 * Runs every config of the module at `configsUrl` on `fixture`. Package failures become entries;
 * harness and browser failures reject.
 */
export async function harness(browser: Browser, { configsUrl, fixture }: { configsUrl: URL; fixture: ReturnType<typeof buildFixture> }): Promise<Run> {
    const { configs } = (await import(configsUrl.href)) as { configs: readonly Config[] };
    const { codeSha, script } = await bundle(configsUrl);
    const { fixtureSha } = fixture;
    const load = serve(script, fixture);
    const outcomes = await schedule(
        configs.map(({ name }) => name),
        ROUNDS,
        (name) => measure(browser, load, name),
    );
    const entries = zipWith(configs, outcomes, ({ name, version }, outcome) =>
        // Rounds ≥ 1, so an outcome without an error has samples.
        'error' in outcome ? { error: outcome.error, name, version } : { batchParseTime: median(outcome.samples)!, name, version },
    );
    return { codeSha, entries, envSha: sha(browser.version()), fixtureSha };
}
