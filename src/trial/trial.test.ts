import { shuffle } from 'd3-array';

import { Runner, TrialOutcome } from '../models';

import { trial } from './trial';

vi.mock('d3-array', async (importOriginal) => ({
    ...(await importOriginal<typeof import('d3-array')>()),
    shuffle: vi.fn((order: number[]) => order.reverse()),
}));
vi.mock('../configs', () => ({
    configs: [
        { packageName: 'a', version: '1.0.0' },
        { packageName: 'b', version: '2.0.0' },
        { packageName: 'c', version: '3.0.0' },
    ],
}));

const data = { csv: 'csv', expectedRows: [['csv']], fixtureSha: 'fixture' };
const bundled = { args: { csv: 'csv' }, codeSha: 'code', script: 'script', taskName: 'task' };
let calls: string[];
let outcomes: Record<string, TrialOutcome[]>;
let runner: Runner<TrialOutcome>;

describe(trial, () => {
    beforeEach(() => {
        vi.mocked(shuffle).mockClear();
        calls = [];
        outcomes = {
            a: [{ value: 3 }, { value: 1 }, { value: 2 }],
            b: [{ value: 5 }, { value: 9 }, { value: 4 }],
            c: [{ value: 6 }, { value: 7 }, { value: 8 }],
        };
        runner = {
            run: ({ packageName }): Promise<TrialOutcome> => {
                calls.push(packageName);
                return Promise.resolve(outcomes[packageName].shift()!);
            },
            runnerName: 'Chromium 1',
            [Symbol.asyncDispose]: vi.fn(),
        };
    });

    it('shuffles once and rotates each package through every position', async () => {
        await trial({ ...bundled, ...data, ...runner });
        expect(shuffle).toHaveBeenCalledOnce();
        expect(calls).toEqual(['c', 'b', 'a', 'b', 'a', 'c', 'a', 'c', 'b']);
    });

    it("reports each package's median in config order after shuffling", async () => {
        expect(await trial({ ...bundled, ...data, ...runner })).toEqual({
            entries: [
                { packageName: 'a', value: 2, version: '1.0.0' },
                { packageName: 'b', value: 5, version: '2.0.0' },
                { packageName: 'c', value: 7, version: '3.0.0' },
            ],
            key: { codeSha: 'code', fixtureSha: 'fixture', runnerName: 'Chromium 1', taskName: 'task' },
        });
    });

    it('reports an error in place of the median', async () => {
        outcomes['a'] = [{ value: 3 }, { error: 'timeout' }];
        const { entries } = await trial({ ...bundled, ...data, ...runner });
        expect(entries[0]).toEqual({ error: 'timeout', packageName: 'a', version: '1.0.0' });
    });
});
