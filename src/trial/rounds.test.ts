import { TrialOutcome } from '../models';

import { rounds } from './rounds';

describe(rounds, () => {
    it('rotates the starting package each round', async () => {
        const calls: string[] = [];
        const tallies = await rounds({
            count: 2,
            packageNames: ['a', 'b', 'c'],
            run: ({ packageName }) => {
                calls.push(packageName);
                return Promise.resolve({ value: calls.length });
            },
        });
        expect(calls).toEqual(['a', 'b', 'c', 'b', 'c', 'a']);
        expect(tallies).toEqual([{ values: [1, 6] }, { values: [2, 4] }, { values: [3, 5] }]);
    });

    it("keeps a package's first error and stops sampling it", async () => {
        const calls: string[] = [];
        const tallies = await rounds({
            count: 3,
            packageNames: ['a', 'b'],
            run: ({ packageName }): Promise<TrialOutcome> => {
                calls.push(packageName);
                return Promise.resolve(packageName === 'a' ? { error: 'timeout' } : { value: 1 });
            },
        });
        expect(calls).toEqual(['a', 'b', 'b', 'b']);
        expect(tallies).toEqual([{ error: 'timeout' }, { values: [1, 1, 1] }]);
    });
});
