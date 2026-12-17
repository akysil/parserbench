import { TrialReport } from '../../trial';
import { TrialResult } from '../models';

import { isCompatible } from './isCompatible';

const report: TrialReport = {
    codeSha: 'code',
    entries: [
        { packageName: 'a', value: 30, version: '1.0.0' },
        { error: 'timeout', packageName: 'b', version: '1.0.0' },
    ],
    fixtureSha: 'fixture',
    runnerName: 'Chromium 1',
    taskName: 'task',
};
const result: TrialResult = { ...report, count: 2 };

describe(isCompatible, () => {
    it('accepts a result of the same code, fixture, runner, task and packages', () => {
        expect(isCompatible({ report, result })).toBe(true);
    });

    it.each([
        ['code', { codeSha: 'other' }],
        ['fixture', { fixtureSha: 'other' }],
        ['runner', { runnerName: 'other' }],
        ['task', { taskName: 'other' }],
        ['package set', { entries: [report.entries[0]] }],
    ])('rejects a result with another %s', (_, change) => {
        expect(isCompatible({ report, result: { ...result, ...change } })).toBe(false);
    });

    it('accepts another package version, which codeSha already covers', () => {
        expect(isCompatible({ report, result: { ...result, entries: [{ ...report.entries[0], version: '0.9.0' }, report.entries[1]] } })).toBe(true);
    });
});
