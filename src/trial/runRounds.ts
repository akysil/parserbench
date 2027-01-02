import { range, shuffle } from 'd3-array';

import { Failure, Runner, TrialOutcome } from '../models';

type Tally = Failure | { values: number[] };

export async function runRounds({ packageNames, run }: { packageNames: readonly string[]; run: Runner<TrialOutcome>['run'] }): Promise<Tally[]> {
    const tallies: Tally[] = packageNames.map(() => ({ values: [] }));
    const { length } = packageNames;
    const order = shuffle(range(length));
    for (let round = 0; round < length; round++) {
        for (let offset = 0; offset < length; offset++) {
            const index = order[(round + offset) % length];
            const tally = tallies[index];
            if ('values' in tally) {
                const result = await run({ packageName: packageNames[index] });
                if ('error' in result) tallies[index] = result;
                else tally.values.push(result.value);
            }
        }
    }
    return tallies;
}
