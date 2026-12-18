import { ZodError } from 'zod';

import { Results } from '../models';

import { readResults } from './readResults';

vi.mock('node:fs', () => ({
    readFileSync: (): string => {
        if (file === undefined) throw new Error('ENOENT');
        return file;
    },
}));

let file: string | undefined;
let stored: Results;

describe(readResults, () => {
    beforeEach(() => {
        stored = {
            trialResults: [
                {
                    count: 2,
                    entries: [{ m2: 2, mean: 1, packageName: 'a', version: '1.0.0' }],
                    key: { codeSha: 'code', fixtureSha: 'fixture', runnerName: 'Chromium 1', taskName: 'metric' },
                },
            ],
            verifyReports: [],
        };
        file = JSON.stringify(stored);
    });

    it('reads committed results', () => {
        expect(readResults()).toEqual(stored);
    });

    it('propagates a missing file', () => {
        file = undefined;
        expect(readResults).toThrow('ENOENT');
    });

    it('rejects truncated JSON', () => {
        file = '{';
        expect(readResults).toThrow(SyntaxError);
    });

    it('validates parsed results', () => {
        file = '{}';
        expect(readResults).toThrow(ZodError);
    });
});
