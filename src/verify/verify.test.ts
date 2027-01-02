import { Fixture } from '../generateFixture';
import { Bundle, Failure, Runner, VerifyOutcome } from '../models';

import { verify } from './verify';

vi.mock('../configs', () => ({
    configs: [
        { options: { o: 'a' }, packageName: 'a', version: '1.0.0' },
        { options: { o: 'b' }, packageName: 'b', version: '2.0.0' },
    ],
    describeOptions: ({ options }: { options: Record<string, string> }): Record<string, string> => options,
}));

let data: Fixture;
let bundled: Bundle<VerifyOutcome>;
let runner: Runner<VerifyOutcome>;

describe(verify, () => {
    beforeEach(() => {
        data = { csv: 'csv', expectedRows: [['csv']], fixtureSha: 'fixture', rowCount: 0 };
        bundled = { args: { csv: 'csv' }, codeSha: 'code', script: 'script', taskName: 'task' };
        runner = {
            run: ({ packageName }): Promise<Failure | VerifyOutcome> => Promise.resolve(packageName === 'a' ? { error: 'mismatch', row: 2 } : { passed: true }),
            runnerName: 'Chromium 1',
            [Symbol.asyncDispose]: vi.fn(),
        };
    });

    it("reports each package's outcome, with its key", async () => {
        expect(await verify({ ...bundled, ...data, ...runner })).toEqual({
            entries: [
                { error: 'mismatch', options: { o: 'a' }, packageName: 'a', row: 2, version: '1.0.0' },
                { options: { o: 'b' }, packageName: 'b', passed: true, version: '2.0.0' },
            ],
            key: { codeSha: 'code', fixtureSha: 'fixture', runnerName: 'Chromium 1', taskName: 'task' },
        });
    });
});
