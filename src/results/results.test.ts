import { Results, TrialReport, TrialResult, VerifyReport } from '../models';

import { results } from './results';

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
const trialReports = [{ key: { taskName: 'metric' } }] as TrialReport[];
const verifyReports = [{ key: { taskName: 'verification' } }] as VerifyReport[];
const trialResults = [{ count: 2 }] as TrialResult[];

describe(results, () => {
    beforeEach(() => {
        stored = { trialResults, verifyReports: [] };
        written = '';
    });

    it('accumulates previous trials and replaces verification reports', () => {
        results({ trialReports, verifyReports });
        expect(JSON.parse(written)).toEqual({ trialResults: { accumulated: { previous: trialResults, trialReports } }, verifyReports });
    });

    it('starts over when the previous results cannot be read', () => {
        stored = undefined;
        results({ trialReports, verifyReports });
        expect(JSON.parse(written)).toEqual({ trialResults: { accumulated: { previous: [], trialReports } }, verifyReports });
    });
});
