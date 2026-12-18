import { Fixture } from '../fixture';
import { Bundle, Runner, TrialOutcome } from '../models';

import { rounds } from './rounds';
import { trial } from './trial';

vi.mock('../configs', () => ({
    configs: [
        { packageName: 'a', version: '1.0.0' },
        { packageName: 'b', version: '2.0.0' },
        { packageName: 'c', version: '3.0.0' },
    ],
}));
vi.mock('./rounds', () => ({
    rounds: vi.fn(() => Promise.resolve(tallies)),
}));

let data: Fixture;
let bundled: Bundle<TrialOutcome>;
let tallies: Awaited<ReturnType<typeof rounds>>;
let runner: Runner<TrialOutcome>;

describe(trial, () => {
    beforeEach(() => {
        data = { csv: 'csv', expectedRows: [['csv']], fixtureSha: 'fixture', rowCount: 0 };
        bundled = { args: { csv: 'csv' }, codeSha: 'code', script: 'script', taskName: 'task' };
        tallies = [{ values: [3, 1, 2] }, { values: [5, 9, 4] }, { values: [6, 7, 8] }];
        runner = { run: vi.fn(), runnerName: 'Chromium 1', [Symbol.asyncDispose]: vi.fn() };
    });

    it("reports each package's median in config order", async () => {
        expect(await trial({ ...bundled, ...data, ...runner })).toEqual({
            entries: [
                { packageName: 'a', value: 2, version: '1.0.0' },
                { packageName: 'b', value: 5, version: '2.0.0' },
                { packageName: 'c', value: 7, version: '3.0.0' },
            ],
            key: { codeSha: 'code', fixtureSha: 'fixture', runnerName: 'Chromium 1', taskName: 'task' },
        });
        expect(rounds).toHaveBeenCalledWith({ packageNames: ['a', 'b', 'c'], run: runner.run });
    });

    it('reports an error in place of the median', async () => {
        tallies[0] = { error: 'timeout' };
        const { entries } = await trial({ ...bundled, ...data, ...runner });
        expect(entries[0]).toEqual({ error: 'timeout', packageName: 'a', version: '1.0.0' });
    });
});
