import { TrialReport } from '../trial';
import { VerifyReport } from '../verify';

import { record } from './record';

vi.mock('node:fs', () => ({
    existsSync: (): boolean => file !== undefined,
    readFileSync: (): string => file!,
    writeFileSync: (_: URL, text: string): void => {
        written = text;
    },
}));
vi.mock('../accumulate', () => ({
    accumulate: (input: unknown): unknown => ({ accumulated: input }),
}));

const trialReports = [{ taskName: 'metric' }] as TrialReport[];
const verifyReports = [{ taskName: 'verification' }] as VerifyReport[];
const result = { codeSha: 'code', count: 1, entries: [{ packageName: 'a', value: 1, version: '1.0.0' }], fixtureSha: 'fixture', runnerName: 'Chromium 1', taskName: 'metric' };
let file: string | undefined;
let written: string;

describe(record, () => {
    it.each([
        ['previous trial results', JSON.stringify({ trialResults: { 'metric Chromium 1': result }, verifyReports: [] }), { 'metric Chromium 1': result }],
        ['no results file', undefined, {}],
        ['a malformed results file', JSON.stringify({ trialResults: { 'metric Chromium 1': { ...result, count: 0 } }, verifyReports: [] }), {}],
    ])('writes trial reports accumulated with %s, and verify reports', (_, contents, previous) => {
        file = contents;
        record({ trialReports, verifyReports });
        expect(JSON.parse(written)).toEqual({ trialResults: { accumulated: { previous, trialReports } }, verifyReports });
    });
});
