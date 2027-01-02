import { Results, TrialReport, TrialResult, VerifyReport } from '../models';

import { updateResults } from './updateResults';

vi.mock('node:fs', () => ({
    writeFileSync: (_: URL, text: string): void => {
        written = text;
    },
}));
vi.mock('./helpers', () => ({
    accumulate: (input: unknown): unknown => ({ accumulated: input }),
}));
vi.mock('./readResults', () => ({
    readResults: (): Results => {
        if (!stored) throw new Error();
        return stored;
    },
}));

let stored: Results | undefined;
let written: string;
let trialReports: TrialReport[];
let verifyReports: VerifyReport[];
let trialResults: TrialResult[];

describe(updateResults, () => {
    beforeEach(() => {
        trialReports = [{ key: { taskName: 'metric' } }] as TrialReport[];
        verifyReports = [{ key: { taskName: 'verification' } }] as VerifyReport[];
        trialResults = [{ count: 2 }] as TrialResult[];
        stored = { trialResults, verifyReports: [] };
        written = '';
    });

    it('accumulates previous trials and replaces verification reports', () => {
        updateResults({ trialReports, verifyReports });
        expect(JSON.parse(written)).toEqual({ trialResults: { accumulated: { previous: trialResults, trialReports } }, verifyReports });
    });

    it('starts over when the previous results cannot be read', () => {
        stored = undefined;
        updateResults({ trialReports, verifyReports });
        expect(JSON.parse(written)).toEqual({ trialResults: { accumulated: { previous: [], trialReports } }, verifyReports });
    });
});
