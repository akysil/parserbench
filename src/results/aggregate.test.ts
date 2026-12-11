import { aggregate } from './aggregate';
import type { Run } from './Run';

const run: Run = {
    codeSha: 'code',
    entries: [
        { batchParseTime: 30, name: 'a', version: '1.0.0' },
        { error: 'timeout', name: 'b', version: '1.0.0' },
    ],
    envSha: 'env',
    fixtureSha: 'fixture',
};
const previous = {
    codeSha: 'code',
    count: 2,
    entries: [
        { batchParseTime: 15, name: 'a', version: '1.0.0' },
        { batchParseTime: 5, name: 'b', version: '1.0.0' },
    ],
    envSha: 'env',
    fixtureSha: 'fixture',
};

it('starts a result from the first run', () => {
    expect(aggregate(undefined, run)).toEqual({ ...run, count: 1 });
});

it('adds a matching run to the running mean of run medians', () => {
    expect(aggregate(previous, run).entries[0]).toEqual({ batchParseTime: 20, name: 'a', version: '1.0.0' });
    expect(aggregate(previous, run).count).toBe(3);
});

it("keeps a package's error once it has one", () => {
    const failed = { ...previous, entries: [previous.entries[0], { error: 'crash', name: 'b', version: '1.0.0' }] };
    expect(aggregate(previous, run).entries[1]).toEqual({ error: 'timeout', name: 'b', version: '1.0.0' });
    expect(aggregate(failed, run).entries[1]).toEqual({ error: 'crash', name: 'b', version: '1.0.0' });
    expect(aggregate(failed, { ...run, entries: [run.entries[0], { batchParseTime: 1, name: 'b', version: '1.0.0' }] }).entries[1]).toEqual({
        error: 'crash',
        name: 'b',
        version: '1.0.0',
    });
});

it.each([
    ['code', { codeSha: 'other' }],
    ['environment', { envSha: 'other' }],
    ['fixture', { fixtureSha: 'other' }],
    ['package version', { entries: [{ ...previous.entries[0], version: '0.9.0' }, previous.entries[1]] }],
    ['package set', { entries: [previous.entries[0]] }],
    ['result shape', { median: 1 }],
])('starts over when the %s changes', (_, change) => {
    expect(aggregate({ ...previous, ...change }, run)).toEqual({ ...run, count: 1 });
});
