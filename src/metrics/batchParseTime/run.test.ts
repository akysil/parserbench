import { TrialOutcome } from '../../models';

import { run } from './run';

vi.mock('../../configs', () => ({
    findConnector: ({ packageName }: { packageName: string }): string => `connector of ${packageName}`,
}));
vi.mock('./time', () => ({
    time: (input: unknown): TrialOutcome => {
        calls.push(input);
        return { value: 1 };
    },
}));

let calls: unknown[];

describe(run, () => {
    beforeEach(() => {
        calls = [];
    });

    it("times the named package's connector", () => {
        expect(run({ csv: 'csv', packageName: 'a' })).toEqual({ value: 1 });
        expect(calls).toEqual([{ connector: 'connector of a', csv: 'csv' }]);
    });
});
