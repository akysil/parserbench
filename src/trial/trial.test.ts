import { Failure, Runner } from '../models';

import { TrialOutcome } from './models';
import { trial } from './trial';

vi.mock('../configs', () => ({
    configs: [
        { packageName: 'a', version: '1.0.0' },
        { packageName: 'b', version: '2.0.0' },
    ],
}));

let outcomes: Record<string, TrialOutcome[]>;
const data = { csv: 'csv', expectedRows: [['csv']], fixtureSha: 'fixture' };
const bundled = { args: { csv: 'csv' }, codeSha: 'code', script: 'script', taskName: 'task' };
let runner: Runner<TrialOutcome>;

describe(trial, () => {
    beforeEach(() => {
        outcomes = {
            a: [{ value: 3 }, { value: 1 }, { value: 2 }, { value: 5 }, { value: 4 }],
            b: [{ value: 1 }, { error: 'timeout' }],
        };
        runner = {
            run: ({ packageName }): Promise<Failure | TrialOutcome> => Promise.resolve(outcomes[packageName].shift()!),
            runnerName: 'Chromium 1',
            [Symbol.asyncDispose]: vi.fn(),
        };
    });

    it("reports each package's median or first error, with its identity and basis", async () => {
        expect(await trial({ ...bundled, ...data, ...runner })).toEqual({
            basis: { codeSha: 'code', fixtureSha: 'fixture' },
            entries: { a: { value: 3, version: '1.0.0' }, b: { error: 'timeout', version: '2.0.0' } },
            identity: { runnerName: 'Chromium 1', taskName: 'task' },
        });
    });
});
