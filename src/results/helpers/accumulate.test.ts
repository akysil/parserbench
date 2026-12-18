import { TrialEntry, TrialReport, TrialResult } from '../../models';

import { accumulate } from './accumulate';

vi.mock('./join', () => ({
    join:
        ({ count }: { count: number }) =>
        (previous: unknown, current: unknown): unknown => ({ count, current, previous }),
}));

const timing = { packageName: 'a', value: 30, version: '1.0.0' };
const error: TrialEntry = { error: 'crash', packageName: 'b', version: '1.0.0' };
const key = { codeSha: 'code', fixtureSha: 'fixture', runnerName: 'Chromium 1', taskName: 'task' };
const report: TrialReport = { entries: [timing, error], key };
const previous = { ...timing, m2: 8, value: 15 };
const result: TrialResult = { count: 2, entries: [previous, error], key };
const first = { count: 1, entries: [{ ...timing, m2: 0 }, error], key };

describe(accumulate, () => {
    it('initializes the first trial', () => {
        expect(accumulate({ previous: [], trialReports: [report] })).toEqual([first]);
    });

    it('joins the previous result of the same key and counts the trial', () => {
        const entries = [
            { count: 2, current: timing, previous },
            { count: 2, current: error, previous: error },
        ];
        expect(accumulate({ previous: [result], trialReports: [report] })).toEqual([{ count: 3, entries, key }]);
    });

    it.each(['codeSha', 'fixtureSha', 'runnerName', 'taskName'])('starts over when %s differs', (name) => {
        expect(accumulate({ previous: [{ ...result, key: { ...key, [name]: 'other' } }], trialReports: [report] })).toEqual([first]);
    });
});
