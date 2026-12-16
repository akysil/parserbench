import { median } from 'd3-array';
import { map, pick, zipWith } from 'lodash-es';

import { configs } from '../configs';
import { CONSTANTS } from '../CONSTANTS';
import { Fixture } from '../fixture';
import { Bundle, Runner } from '../models';

import { CONFIG } from './CONFIG';
import { TrialEntry, TrialOutcome, TrialReport } from './models';
import { rounds } from './rounds';

const { ROUNDS } = CONFIG;
const { REPORT_KEYS } = CONSTANTS;

export async function trial({ run, ...keys }: Bundle<TrialOutcome> & Fixture & Runner<TrialOutcome>): Promise<TrialReport> {
    const tallies = await rounds({ count: ROUNDS, packageNames: map(configs, 'packageName'), run });
    const entries = zipWith(configs, tallies, ({ packageName, version }, tally): TrialEntry =>
        // Rounds ≥ 1, so a tally without an error has values.
        'error' in tally ? { ...tally, packageName, version } : { packageName, value: median(tally.values)!, version },
    );
    return { ...pick(keys, REPORT_KEYS), entries };
}
