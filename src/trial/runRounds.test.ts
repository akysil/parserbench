import { shuffle } from 'd3-array';
import { chunk, unzip } from 'lodash-es';

import { TrialOutcome } from '../models';

import { runRounds } from './runRounds';

vi.mock('d3-array', async (importOriginal) => ({
    ...(await importOriginal<typeof import('d3-array')>()),
    shuffle: vi.fn((order: number[]) => order.reverse()),
}));

let packageNames: string[];
let calls: string[];

describe(runRounds, () => {
    beforeEach(() => {
        vi.mocked(shuffle).mockClear();
        packageNames = ['a', 'b', 'c'];
        calls = [];
    });

    it('shuffles once and runs each package once per round and once per position', async () => {
        await runRounds({
            packageNames,
            run: ({ packageName }) => {
                calls.push(packageName);
                return Promise.resolve({ value: 1 });
            },
        });
        const schedule = chunk(calls, packageNames.length);
        expect(shuffle).toHaveBeenCalledOnce();
        expect(schedule[0]).toEqual([...packageNames].reverse());
        for (const group of [...schedule, ...unzip(schedule)]) expect(group.sort()).toEqual(packageNames);
    });

    it("keeps a package's first error and stops sampling it", async () => {
        const tallies = await runRounds({
            packageNames: ['a', 'b'],
            run: ({ packageName }): Promise<TrialOutcome> => {
                calls.push(packageName);
                return Promise.resolve(packageName === 'a' ? { error: 'timeout' } : { value: 1 });
            },
        });
        expect(calls).toEqual(['b', 'a', 'b']);
        expect(tallies).toEqual([{ error: 'timeout' }, { values: [1, 1] }]);
    });
});
