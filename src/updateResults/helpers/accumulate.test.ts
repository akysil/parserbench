import { TrialEntry, TrialReport, TrialResult } from '../../models';

import { accumulate } from './accumulate';

vi.mock('./join', () => ({
    join:
        ({ count }: { count: number }) =>
        (previous: unknown, current: unknown): unknown => ({ count, current, previous }),
}));

let pkg: Pick<TrialEntry, 'packageName' | 'version'>;
let error: TrialEntry;
let report: TrialReport;
let result: TrialResult;
let first: TrialResult;

describe(accumulate, () => {
    beforeEach(() => {
        pkg = { packageName: 'a', version: '1.0.0' };
        error = { error: 'crash', packageName: 'b', version: '1.0.0' };
        report = {
            entries: [{ ...pkg, value: 30 }, error],
            key: { codeSha: 'code', fixtureSha: 'fixture', runnerName: 'Chromium 1', taskName: 'task' },
        };
        result = { count: 2, entries: [{ ...pkg, m2: 8, mean: 15 }, error], key: report.key };
        first = { count: 1, entries: [{ ...pkg, m2: 0, mean: 30 }, error], key: report.key };
    });

    it('initializes the first trial', () => {
        expect(accumulate({ previous: [], trialReports: [report] })).toEqual([first]);
    });

    it('joins the previous result of the same key and counts the trial', () => {
        expect(accumulate({ previous: [result], trialReports: [report] })).toEqual([
            {
                count: 3,
                entries: [
                    { count: 2, current: report.entries[0], previous: result.entries[0] },
                    { count: 2, current: error, previous: error },
                ],
                key: report.key,
            },
        ]);
    });

    it.each(['codeSha', 'fixtureSha', 'runnerName', 'taskName'])('starts over when %s differs', (name) => {
        result.key = { ...report.key, [name]: 'other' };
        expect(accumulate({ previous: [result], trialReports: [report] })).toEqual([first]);
    });
});
