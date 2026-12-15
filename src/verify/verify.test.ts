import { Failure, Runner } from '../models';

import { VerifyOutcome } from './models';
import { verify } from './verify';

vi.mock('../configs', () => ({
    configs: [
        { packageName: 'a', version: '1.0.0' },
        { packageName: 'b', version: '2.0.0' },
    ],
}));

const data = { csv: 'csv', expectedRows: [['csv']], fixtureSha: 'fixture' };
const bundled = { args: { csv: 'csv' }, codeSha: 'code', script: 'script', taskName: 'task' };
let runner: Runner<VerifyOutcome>;

describe(verify, () => {
    beforeEach(() => {
        runner = {
            run: ({ packageName }): Promise<Failure | VerifyOutcome> => Promise.resolve(packageName === 'a' ? { error: 'mismatch', row: 2 } : { passed: true }),
            runnerName: 'Chromium 1',
            [Symbol.asyncDispose]: vi.fn(),
        };
    });

    it("reports each package's outcome, keyed by task, code, runner and fixture", async () => {
        expect(await verify({ ...bundled, ...data, ...runner })).toEqual({
            codeSha: 'code',
            entries: [
                { error: 'mismatch', packageName: 'a', row: 2, version: '1.0.0' },
                { packageName: 'b', passed: true, version: '2.0.0' },
            ],
            fixtureSha: 'fixture',
            runnerName: 'Chromium 1',
            taskName: 'task',
        });
    });
});
