import { record } from './record';
import { TrialReport } from './trial';
import { VerifyReport } from './verify';

vi.mock('node:fs', () => ({
    existsSync: (): boolean => file !== undefined,
    readFileSync: (): string => file!,
    writeFileSync: (_: URL, text: string): void => {
        written = text;
    },
}));
vi.mock('./accumulate', () => ({
    accumulate: (input: unknown): unknown => ({ accumulated: input }),
}));

const trialReports = [{ taskName: 'metric' }] as TrialReport[];
const verifyReports = [{ taskName: 'verification' }] as VerifyReport[];
const result = { codeSha: 'code', count: 1, entries: [{ packageName: 'a', value: 1, version: '1.0.0' }], fixtureSha: 'fixture', runnerName: 'Chromium 1', taskName: 'metric' };
let file: string | undefined;
let written: string;

describe(record, () => {
    it.each([
        ['previous trial results', JSON.stringify({ trialResults: [result] }), [result]],
        ['a malformed result', JSON.stringify({ trialResults: [{ ...result, count: 0 }] }), []],
        ['no results file', undefined, []],
        ['a file without trial results', JSON.stringify([]), []],
    ])('writes trial reports accumulated with %s, and verify reports', (_, contents, previous) => {
        file = contents;
        record({ trialReports, verifyReports });
        expect(JSON.parse(written)).toEqual({ trialResults: { accumulated: { previous, trialReports } }, verifyReports });
    });
});
