import { TrialReport } from '../../trial';

import { compatibleResult } from './compatibleResult';

const report: TrialReport = {
    codeSha: 'code',
    entries: [
        { packageName: 'a', value: 30, version: '1.0.0' },
        { error: 'timeout', packageName: 'b', version: '1.0.0' },
        { detail: 'bad CSV', error: 'throws', packageName: 'c', version: '1.0.0' },
    ],
    fixtureSha: 'fixture',
    runnerName: 'Chromium 1',
    taskName: 'task',
};
const result = { ...report, count: 2 };

describe(compatibleResult, () => {
    it('accepts a result of the same code, fixture, runner, task and packages', () => {
        expect(compatibleResult(report).safeParse(result).success).toBe(true);
    });

    it.each([
        ['code', { codeSha: 'other' }],
        ['fixture', { fixtureSha: 'other' }],
        ['runner', { runnerName: 'other' }],
        ['task', { taskName: 'other' }],
        ['package set', { entries: [report.entries[0]] }],
        ['error shape', { entries: [report.entries[0], { error: 'timeout: 5 s', packageName: 'b', version: '1.0.0' }, report.entries[2]] }],
        ['result shape', { median: 1 }],
    ])('rejects a result with another %s', (_, change) => {
        expect(compatibleResult(report).safeParse({ ...result, ...change }).success).toBe(false);
    });

    it('accepts another package version, which codeSha already covers', () => {
        expect(compatibleResult(report).safeParse({ ...result, entries: [{ ...report.entries[0], version: '0.9.0' }, ...report.entries.slice(1)] }).success).toBe(true);
    });
});
