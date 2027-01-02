import { median } from 'd3-array';
import { map, zipWith } from 'lodash-es';

import { configs, describeOptions } from '../configs';
import { Fixture } from '../generateFixture';
import { Bundle, Runner, TrialEntry, TrialOutcome, TrialReport } from '../models';

import { runRounds } from './runRounds';

export async function trial({ codeSha, fixtureSha, run, runnerName, taskName }: Bundle<TrialOutcome> & Fixture & Runner<TrialOutcome>): Promise<TrialReport> {
    const tallies = await runRounds({ packageNames: map(configs, 'packageName'), run });
    const entries = zipWith(configs, tallies, ({ options, packageName, version }, tally): TrialEntry => {
        const pkg = { options: describeOptions({ options }), packageName, version };
        // Rounds ≥ 1, so a tally without an error has values.
        return 'error' in tally ? { ...tally, ...pkg } : { ...pkg, value: median(tally.values)! };
    });
    return { entries, key: { codeSha, fixtureSha, runnerName, taskName } };
}
