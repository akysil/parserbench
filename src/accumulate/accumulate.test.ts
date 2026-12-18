import { TrialEntry, TrialReport } from '../trial';

import { accumulate } from './accumulate';
import { TrialResult } from './models';

vi.mock('./helpers', () => ({
    compatibleResult: (): { safeParse: (result: TrialResult) => { success: boolean } } => ({
        safeParse: (result: TrialResult): { success: boolean } => ({ success: result === matching }),
    }),
    join: (): TrialEntry => joined,
}));

let joined: TrialEntry;
let matching: TrialResult;
let other: TrialResult;
let report: TrialReport;

describe(accumulate, () => {
    beforeEach(() => {
        joined = { packageName: 'a', value: 20, version: '1.0.0' };
        report = { codeSha: 'code', entries: [{ packageName: 'a', value: 30, version: '1.0.0' }], fixtureSha: 'fixture', runnerName: 'Chromium 1', taskName: 'task' };
        matching = { ...report, count: 2 };
        other = { ...report, count: 5 };
    });

    it('joins each entry of the compatible previous result and counts the trial', () => {
        expect(accumulate({ previous: [other, matching], trialReports: [report] })).toEqual([{ ...report, count: 3, entries: [joined] }]);
    });

    it.each([
        ['no previous result is compatible', (): TrialResult[] => [other]],
        ['there are no previous results', (): TrialResult[] => []],
    ])('starts over when %s', (_, previous) => {
        expect(accumulate({ previous: previous(), trialReports: [report] })).toEqual([{ ...report, count: 1 }]);
    });
});
