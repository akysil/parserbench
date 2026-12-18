import { ResultEntry, Results, TrialResult } from '../models';

import { readResults } from './readResults';

vi.mock('node:fs', () => ({
    readFileSync: (): string => {
        if (file === undefined) throw new Error('ENOENT');
        return file;
    },
}));

let file: string | undefined;
let pkg: Pick<ResultEntry, 'packageName' | 'version'>;
let trial: TrialResult;
let stored: Results;

describe(readResults, () => {
    beforeEach(() => {
        pkg = { packageName: 'a', version: '1.0.0' };
        trial = {
            count: 2,
            entries: [{ ...pkg, m2: 2, mean: 1 }],
            key: { codeSha: 'code', fixtureSha: 'fixture', runnerName: 'Chromium 1', taskName: 'metric' },
        };
        stored = { trialResults: [trial], verifyReports: [] };
        file = JSON.stringify(stored);
    });

    it('reads committed results', () => {
        expect(readResults()).toEqual(stored);
    });

    it.each([
        ['missing file', undefined],
        ['truncated JSON', '{'],
    ])('throws for %s', (_, contents) => {
        file = contents;
        expect(readResults).toThrow();
    });

    it.each([
        ['legacy timings', { value: 1 }],
        ['missing m2', { mean: 1 }],
    ])('throws for %s', (_, timing) => {
        file = JSON.stringify({ ...stored, trialResults: [{ ...trial, entries: [{ ...pkg, ...timing }] }] });
        expect(readResults).toThrow();
    });

    it('throws for an invalid count', () => {
        trial.count = 0;
        file = JSON.stringify(stored);
        expect(readResults).toThrow();
    });
});
