import { TrialEntry, TrialReport } from '../../trial';
import { TrialResult } from '../models';

import { accumulate } from './accumulate';

vi.mock('./join', () => ({
    join: (): (() => TrialEntry) => () => joined,
}));

let joined: TrialEntry;
let report: TrialReport;
let result: TrialResult;

describe(accumulate, () => {
    beforeEach(() => {
        joined = { packageName: 'a', value: 20, version: '1.0.0' };
        report = { entries: [{ packageName: 'a', value: 30, version: '1.0.0' }], key: { codeSha: 'code', fixtureSha: 'fixture', runnerName: 'Chromium 1', taskName: 'task' } };
        result = { ...report, count: 2 };
    });

    it('joins the previous result of the same key and counts the trial', () => {
        expect(accumulate({ previous: [result], trialReports: [report] })).toEqual([{ ...report, count: 3, entries: [joined] }]);
    });

    it.each(['codeSha', 'fixtureSha', 'runnerName', 'taskName'])('starts over when %s differs', (name) => {
        expect(accumulate({ previous: [{ ...result, key: { ...result.key, [name]: 'other' } }], trialReports: [report] })).toEqual([{ ...report, count: 1 }]);
    });
});
