import { median } from 'd3-array';
import { map, zipWith } from 'lodash-es';

import { configs } from '../configs';
import { Fixture } from '../fixture';

import { CONFIG } from './CONFIG';
import { Bundle, Runner, TrialEntry, TrialOutcome, TrialReport } from './models';
import { rounds } from './rounds';

const { ROUNDS } = CONFIG;

export async function trial({ codeSha, fixtureSha, run, runnerName, taskName }: Bundle & Fixture & Runner<TrialOutcome>): Promise<TrialReport> {
    const tallies = await rounds({ count: ROUNDS, packageNames: map(configs, 'packageName'), run });
    const entries = zipWith(configs, tallies, ({ packageName, version }, tally): TrialEntry =>
        // Rounds ≥ 1, so a tally without an error has values.
        'error' in tally ? { error: tally.error, packageName, version } : { packageName, value: median(tally.values)!, version },
    );
    return { codeSha, entries, fixtureSha, runnerName, taskName };
}
