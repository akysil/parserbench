import { Failure, Runner } from '../models';

import { TrialOutcome } from './models';

type Tally = Failure | { values: number[] };

export async function rounds({ count, packageNames, run }: { count: number; packageNames: readonly string[]; run: Runner<TrialOutcome>['run'] }): Promise<Tally[]> {
    const tallies: Tally[] = packageNames.map(() => ({ values: [] }));
    const { length } = packageNames;
    for (let round = 0; round < count; round++) {
        for (let offset = 0; offset < length; offset++) {
            const index = (round + offset) % length;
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
