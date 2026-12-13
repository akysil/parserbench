import { median } from 'd3-array';
import { map, zipWith } from 'lodash-es';
import { Browser } from 'playwright';

import { Run } from '../aggregate';
import { Config } from '../configs';
import { Fixture } from '../fixture';
import { sha } from '../sha';

import { bundle } from './bundle';
import { CONFIG } from './CONFIG';
import { measure } from './measure';
import { schedule } from './schedule';
import { serve } from './serve';

const { ROUNDS } = CONFIG;

/**
 * Runs every config of the module at `configsUrl` on `fixture`. Package failures become entries;
 * harness and browser failures reject.
 */
export async function harness(browser: Browser, { configsUrl, fixture }: { configsUrl: URL; fixture: Fixture }): Promise<Run> {
    const { configs } = (await import(configsUrl.href)) as { configs: readonly Config[] };
    const { codeSha, script } = await bundle(configsUrl);
    const { fixtureSha } = fixture;
    const load = serve(script, fixture);
    const outcomes = await schedule(map(configs, 'name'), ROUNDS, (name) => measure(browser, load, name));
    const entries = zipWith(configs, outcomes, ({ name, version }, outcome) =>
        // Rounds ≥ 1, so an outcome without an error has samples.
        'error' in outcome ? { error: outcome.error, name, version } : { batchParseTime: median(outcome.samples)!, name, version },
    );
    return { codeSha, entries, envSha: sha(browser.version()), fixtureSha };
}
