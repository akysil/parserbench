import { Fixture } from '../generateFixture';
import { Bundle, Runner, TrialOutcome } from '../models';

import { runRounds } from './runRounds';
import { trial } from './trial';

vi.mock('../configs', () => ({
    configs: [
        { options: { o: 'a' }, packageName: 'a', version: '1.0.0' },
        { options: { o: 'b' }, packageName: 'b', version: '2.0.0' },
        { options: { o: 'c' }, packageName: 'c', version: '3.0.0' },
    ],
    describeOptions: ({ options }: { options: Record<string, string> }): Record<string, string> => options,
}));
vi.mock('./runRounds', () => ({
    runRounds: vi.fn(() => Promise.resolve(tallies)),
}));

let data: Fixture;
let bundled: Bundle<TrialOutcome>;
let tallies: Awaited<ReturnType<typeof runRounds>>;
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
                { options: { o: 'a' }, packageName: 'a', value: 2, version: '1.0.0' },
                { options: { o: 'b' }, packageName: 'b', value: 5, version: '2.0.0' },
                { options: { o: 'c' }, packageName: 'c', value: 7, version: '3.0.0' },
            ],
            key: { codeSha: 'code', fixtureSha: 'fixture', runnerName: 'Chromium 1', taskName: 'task' },
        });
        expect(runRounds).toHaveBeenCalledWith({ packageNames: ['a', 'b', 'c'], run: runner.run });
    });

    it('reports an error in place of the median', async () => {
        tallies[0] = { error: 'timeout' };
        const { entries } = await trial({ ...bundled, ...data, ...runner });
        expect(entries[0]).toEqual({ error: 'timeout', options: { o: 'a' }, packageName: 'a', version: '1.0.0' });
    });
});
