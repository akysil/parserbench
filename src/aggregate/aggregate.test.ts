import { TrialEntry, TrialReport } from '../trial';

import { aggregate } from './aggregate';
import { TrialResult } from './models';

vi.mock('./helpers', () => ({
    join: (): TrialEntry => joined,
    resultSchema: (): { safeParse: (result: unknown) => typeof parsed } => ({
        safeParse: (result: unknown): typeof parsed => (result === matching ? parsed : { success: false }),
    }),
}));

const matching = { matching: true };
let joined: TrialEntry;
let parsed: { data: TrialResult; success: true } | { success: false };
let report: TrialReport;

describe(aggregate, () => {
    beforeEach(() => {
        joined = { packageName: 'a', value: 20, version: '1.0.0' };
        report = { codeSha: 'code', entries: [{ packageName: 'a', value: 30, version: '1.0.0' }], fixtureSha: 'fixture', runnerName: 'Chromium 1', taskName: 'task' };
        parsed = { data: { ...report, count: 2 }, success: true };
    });

    it('joins each entry of the matching previous result and counts the trial', () => {
        expect(aggregate({ previous: [{}, matching], trialReports: [report] })).toEqual([{ ...report, count: 3, entries: [joined] }]);
    });

    it.each([
        ['no previous result matches', [{}]],
        ['there are no previous results', undefined],
    ])('starts over when %s', (_, previous) => {
        expect(aggregate({ previous, trialReports: [report] })).toEqual([{ ...report, count: 1 }]);
    });
});
