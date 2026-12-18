import { TrialReport, VerifyReport } from '../models';

import { results } from './results';

vi.mock('node:fs', () => ({
    readFileSync: (): string => {
        if (file === undefined) throw new Error('ENOENT');
        return file;
    },
    writeFileSync: (_: URL, text: string): void => {
        written = text;
    },
}));
vi.mock('./helpers', () => ({
    accumulate: (input: unknown): unknown => ({ accumulated: input }),
}));

const trialReports = [{ key: { taskName: 'metric' } }] as TrialReport[];
const verifyReports = [{ key: { taskName: 'verification' } }] as VerifyReport[];
const entry = { packageName: 'a', value: 1, version: '1.0.0' };
const result = {
    count: 2,
    entries: [{ ...entry, m2: 2 }],
    key: { codeSha: 'code', fixtureSha: 'fixture', runnerName: 'Chromium 1', taskName: 'metric' },
};
let file: string | undefined;
let written: string;

describe(results, () => {
    it.each([
        ['previous trial results', JSON.stringify({ trialResults: [result], verifyReports: [] }), [result]],
        ['results without m2', JSON.stringify({ trialResults: [{ ...result, entries: [entry] }], verifyReports: [] }), []],
        ['no results file', undefined, []],
        ['truncated JSON', '{', []],
        ['a malformed results file', JSON.stringify({ trialResults: [{ ...result, count: 0 }], verifyReports: [] }), []],
    ])('writes trial reports accumulated with %s, and verify reports', (_, contents, previous) => {
        file = contents;
        results({ trialReports, verifyReports });
        expect(JSON.parse(written)).toEqual({ trialResults: { accumulated: { previous, trialReports } }, verifyReports });
    });
});
