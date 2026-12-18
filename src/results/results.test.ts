import { TrialReport } from '../trial';
import { VerifyReport } from '../verify';

import { results } from './results';

vi.mock('node:fs', () => ({
    existsSync: (): boolean => file !== undefined,
    readFileSync: (): string => file!,
    writeFileSync: (_: URL, text: string): void => {
        written = text;
    },
}));
vi.mock('./helpers', () => ({
    accumulate: (input: unknown): unknown => ({ accumulated: input }),
}));

const trialReports = [{ identity: { taskName: 'metric' } }] as TrialReport[];
const verifyReports = [{ identity: { taskName: 'verification' } }] as VerifyReport[];
const result = {
    basis: { codeSha: 'code', fixtureSha: 'fixture' },
    count: 1,
    entries: { a: { value: 1, version: '1.0.0' } },
    identity: { runnerName: 'Chromium 1', taskName: 'metric' },
};
let file: string | undefined;
let written: string;

describe(results, () => {
    it.each([
        ['previous trial results', JSON.stringify({ trialResults: { 'metric Chromium 1': result }, verifyReports: [] }), { 'metric Chromium 1': result }],
        ['no results file', undefined, {}],
        ['a malformed results file', JSON.stringify({ trialResults: { 'metric Chromium 1': { ...result, count: 0 } }, verifyReports: [] }), {}],
    ])('writes trial reports accumulated with %s, and verify reports', (_, contents, previous) => {
        file = contents;
        results({ trialReports, verifyReports });
        expect(JSON.parse(written)).toEqual({ trialResults: { accumulated: { previous, trialReports } }, verifyReports });
    });
});
