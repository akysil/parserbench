import { TrialEntry, TrialReport } from '../trial';

import { accumulate } from './accumulate';
import { TrialResult } from './models';

vi.mock('node:process', () => ({
    stderr: { write: (text: string): boolean => logged.push(text) > 0 },
}));
vi.mock('./helpers', () => ({
    changedKey: (): string | undefined => changed,
    join: (): TrialEntry => joined,
}));

let changed: string | undefined;
let joined: TrialEntry;
let logged: string[];
let report: TrialReport;
let result: TrialResult;

describe(accumulate, () => {
    beforeEach(() => {
        changed = undefined;
        joined = { packageName: 'a', value: 20, version: '1.0.0' };
        logged = [];
        report = { codeSha: 'code', entries: [{ packageName: 'a', value: 30, version: '1.0.0' }], fixtureSha: 'fixture', runnerName: 'Chromium 1', taskName: 'task' };
        result = { ...report, count: 2 };
    });

    it('joins the previous result of the same task and runner, keyed by both, and counts the trial', () => {
        expect(accumulate({ previous: { 'task Chromium 1': result }, trialReports: [report] })).toEqual({ 'task Chromium 1': { ...report, count: 3, entries: [joined] } });
    });

    it('starts over when there is no previous result of the same task and runner', () => {
        expect(accumulate({ previous: { 'task Chromium 2': result }, trialReports: [report] })).toEqual({ 'task Chromium 1': { ...report, count: 1 } });
    });

    it('starts over, saying why, when a compared key changed', () => {
        changed = 'codeSha';
        expect(accumulate({ previous: { 'task Chromium 1': result }, trialReports: [report] })).toEqual({ 'task Chromium 1': { ...report, count: 1 } });
        expect(logged).toEqual(['task Chromium 1: codeSha changed, starting over\n']);
    });
});
