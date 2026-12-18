import { readResults } from './readResults';

vi.mock('node:fs', () => ({
    readFileSync: (): string => {
        if (file === undefined) throw new Error('ENOENT');
        return file;
    },
}));

let file: string | undefined;
const pkg = { packageName: 'a', version: '1.0.0' };
const trial = {
    count: 2,
    entries: [{ ...pkg, m2: 2, mean: 1 }],
    key: { codeSha: 'code', fixtureSha: 'fixture', runnerName: 'Chromium 1', taskName: 'metric' },
};
const stored = { trialResults: [trial], verifyReports: [] };

describe(readResults, () => {
    beforeEach(() => {
        file = JSON.stringify(stored);
    });

    it('reads committed results', () => {
        expect(readResults()).toEqual(stored);
    });

    it.each([
        ['missing file', undefined],
        ['truncated JSON', '{'],
        ['legacy timings', JSON.stringify({ ...stored, trialResults: [{ ...trial, entries: [{ ...pkg, value: 1 }] }] })],
        ['missing m2', JSON.stringify({ ...stored, trialResults: [{ ...trial, entries: [{ ...pkg, mean: 1 }] }] })],
        ['invalid count', JSON.stringify({ ...stored, trialResults: [{ ...trial, count: 0 }] })],
    ])('throws for %s', (_, contents) => {
        file = contents;
        expect(readResults).toThrow();
    });
});
