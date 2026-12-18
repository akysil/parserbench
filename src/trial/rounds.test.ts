import { shuffle } from 'd3-array';
import { chunk, unzip } from 'lodash-es';

import { TrialOutcome } from '../models';

import { rounds } from './rounds';

vi.mock('d3-array', async (importOriginal) => ({
    ...(await importOriginal<typeof import('d3-array')>()),
    shuffle: vi.fn((order: number[]) => order.reverse()),
}));

let packageNames: string[];
let calls: string[];

describe(rounds, () => {
    beforeEach(() => {
        vi.mocked(shuffle).mockClear();
        packageNames = ['a', 'b', 'c'];
        calls = [];
    });

    it('shuffles once and runs each package once per round and once per position', async () => {
        await rounds({
            packageNames,
            run: ({ packageName }) => {
                calls.push(packageName);
                return Promise.resolve({ value: 1 });
            },
        });
        expect(shuffle).toHaveBeenCalledOnce();
        expect(calls.slice(0, packageNames.length)).toEqual([...packageNames].reverse());
        chunk(calls, packageNames.length).forEach((round) => expect(round.sort()).toEqual(packageNames));
        unzip(chunk(calls, packageNames.length)).forEach((position) => expect(position.sort()).toEqual(packageNames));
    });

    it("keeps a package's first error and stops sampling it", async () => {
        expect(
            await rounds({
                packageNames: ['a', 'b'],
                run: ({ packageName }): Promise<TrialOutcome> => {
                    calls.push(packageName);
                    return Promise.resolve(packageName === 'a' ? { error: 'timeout' } : { value: 1 });
                },
            }),
        ).toEqual([{ error: 'timeout' }, { values: [1, 1] }]);
        expect(calls).toEqual(['b', 'a', 'b']);
    });
});
