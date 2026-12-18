import { median } from 'd3-array';
import { fromPairs, map, zipWith } from 'lodash-es';

import { configs } from '../configs';
import { Fixture } from '../fixture';
import { Bundle, Runner } from '../models';

import { CONFIG } from './CONFIG';
import { TrialEntry, TrialOutcome, TrialReport } from './models';
import { rounds } from './rounds';

const { ROUNDS } = CONFIG;

export async function trial({ codeSha, fixtureSha, run, runnerName, taskName }: Bundle<TrialOutcome> & Fixture & Runner<TrialOutcome>): Promise<TrialReport> {
    const tallies = await rounds({ count: ROUNDS, packageNames: map(configs, 'packageName'), run });
    const entries = zipWith(configs, tallies, ({ packageName, version }, tally): [string, TrialEntry] => [
        packageName,
        // Rounds ≥ 1, so a tally without an error has values.
        'error' in tally ? { ...tally, version } : { value: median(tally.values)!, version },
    ]);
    return { basis: { codeSha, fixtureSha }, entries: fromPairs(entries), identity: { runnerName, taskName } };
}
