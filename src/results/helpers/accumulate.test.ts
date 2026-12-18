import { TrialEntry, TrialReport } from '../../trial';
import { TrialResult } from '../models';

import { accumulate } from './accumulate';

vi.mock('node:process', () => ({
    stderr: { write: (text: string): boolean => logged.push(text) > 0 },
}));
vi.mock('./join', () => ({
    join: (): TrialEntry => joined,
}));

const id = 'task Chromium 1';
let joined: TrialEntry;
let logged: string[];
let report: TrialReport;
let result: TrialResult;

describe(accumulate, () => {
    beforeEach(() => {
        joined = { value: 20, version: '1.0.0' };
        logged = [];
        report = {
            basis: { codeSha: 'code', fixtureSha: 'fixture' },
            entries: { a: { value: 30, version: '1.0.0' } },
            identity: { runnerName: 'Chromium 1', taskName: 'task' },
        };
        result = { ...report, count: 2 };
    });

    it('joins the previous result of the same identity and counts the trial', () => {
        expect(accumulate({ previous: { [id]: result }, trialReports: [report] })).toEqual({ [id]: { ...report, count: 3, entries: { a: joined } } });
    });

    it('starts over without a previous result of the same identity', () => {
        expect(accumulate({ previous: { 'task Chromium 2': result }, trialReports: [report] })).toEqual({ [id]: { ...report, count: 1 } });
    });

    it.each([
        ['codeSha', { basis: { codeSha: 'other', fixtureSha: 'fixture' } }],
        ['fixtureSha', { basis: { codeSha: 'code', fixtureSha: 'other' } }],
        ['packageNames', { entries: { b: { value: 30, version: '1.0.0' } } }],
    ])('starts over, saying so, when %s changed', (key, change) => {
        expect(accumulate({ previous: { [id]: { ...result, ...change } }, trialReports: [report] })).toEqual({ [id]: { ...report, count: 1 } });
        expect(logged).toEqual([`${id}: ${key} changed, starting over\n`]);
    });

    it('joins across package versions, which codeSha already covers', () => {
        expect(accumulate({ previous: { [id]: { ...result, entries: { a: { value: 30, version: '0.9.0' } } } }, trialReports: [report] })).toEqual({
            [id]: { ...report, count: 3, entries: { a: joined } },
        });
    });
});
