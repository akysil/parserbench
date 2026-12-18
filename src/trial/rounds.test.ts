import { TrialOutcome } from '../models';

import { rounds } from './rounds';

describe(rounds, () => {
    it("keeps a package's first error and stops sampling it", async () => {
        const calls: string[] = [];
        const tallies = await rounds({
            packageNames: ['a', 'b'],
            run: ({ packageName }): Promise<TrialOutcome> => {
                calls.push(packageName);
                return Promise.resolve(packageName === 'a' ? { error: 'timeout' } : { value: 1 });
            },
        });
        expect(calls.sort()).toEqual(['a', 'b', 'b']);
        expect(tallies).toEqual([{ error: 'timeout' }, { values: [1, 1] }]);
    });
});
