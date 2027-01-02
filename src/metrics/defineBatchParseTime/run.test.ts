import { TrialOutcome } from '../../models';

import { run } from './run';

vi.mock('../../configs', () => ({
    findConnector: ({ packageName }: { packageName: string }): string => `connector of ${packageName}`,
}));
vi.mock('./time', () => ({
    time: (input: unknown): Promise<TrialOutcome> => {
        calls.push(input);
        return Promise.resolve({ value: 1 });
    },
}));

let calls: unknown[];

describe(run, () => {
    beforeEach(() => {
        calls = [];
    });

    it("times the named package's connector", async () => {
        expect(await run({ csv: 'csv', packageName: 'a' })).toEqual({ value: 1 });
        expect(calls).toEqual([{ connector: 'connector of a', csv: 'csv' }]);
    });
});
