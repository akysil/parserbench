import { resultSchema } from './resultSchema';

const run = {
    codeSha: 'code',
    entries: [
        { batchParseTime: 30, name: 'a', version: '1.0.0' },
        { error: 'timeout', name: 'b', version: '1.0.0' },
    ],
    envSha: 'env',
    fixtureSha: 'fixture',
};
const result = { ...run, count: 2 };

describe(resultSchema, () => {
    it('accepts a result of the same code, environment, fixture and packages', () => {
        expect(resultSchema(run).safeParse(result).success).toBe(true);
    });

    it.each([
        ['code', { codeSha: 'other' }],
        ['environment', { envSha: 'other' }],
        ['fixture', { fixtureSha: 'other' }],
        ['package version', { entries: [{ ...run.entries[0], version: '0.9.0' }, run.entries[1]] }],
        ['package set', { entries: [run.entries[0]] }],
        ['result shape', { median: 1 }],
    ])('rejects a result with another %s', (_, change) => {
        expect(resultSchema(run).safeParse({ ...result, ...change }).success).toBe(false);
    });
});
