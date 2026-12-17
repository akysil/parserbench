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
let file: string | undefined;
let written: string;

describe(record, () => {
    it.each([
        ['previous trial results', JSON.stringify({ trialResults: ['previous'] }), ['previous']],
        ['no results file', undefined, undefined],
        ['a file without trial results', JSON.stringify([]), undefined],
    ])('writes trial reports accumulated with %s, and verify reports', (_, contents, previous) => {
        file = contents;
        record({ trialReports, verifyReports });
        expect(JSON.parse(written)).toEqual({ trialResults: { accumulated: { previous, trialReports } }, verifyReports });
    });
});
