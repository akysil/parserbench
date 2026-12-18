import { TrialReport } from '../../trial';

import { changedKey } from './changedKey';

const current: TrialReport = {
    codeSha: 'code',
    entries: [
        { packageName: 'a', value: 30, version: '1.0.0' },
        { error: 'timeout', packageName: 'b', version: '1.0.0' },
    ],
    fixtureSha: 'fixture',
    runnerName: 'Chromium 1',
    taskName: 'task',
};

describe(changedKey, () => {
    it('finds nothing changed in a result of the same code, fixture and packages', () => {
        expect(changedKey({ current, previous: current })).toBeUndefined();
    });

    it.each([
        ['codeSha', { codeSha: 'other' }],
        ['fixtureSha', { fixtureSha: 'other' }],
        ['packageNames', { entries: [current.entries[0]] }],
    ])('names %s when it changed', (key, change) => {
        expect(changedKey({ current, previous: { ...current, ...change } })).toBe(key);
    });

    it('ignores another package version, which codeSha already covers', () => {
        expect(changedKey({ current, previous: { ...current, entries: [{ ...current.entries[0], version: '0.9.0' }, current.entries[1]] } })).toBeUndefined();
    });
});
