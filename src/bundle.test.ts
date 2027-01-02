import { BuildOptions } from 'esbuild';

import { bundle } from './bundle';

vi.mock('esbuild', () => ({
    build: ({ stdin }: BuildOptions): Promise<{ outputFiles: { text: string }[] }> => Promise.resolve({ outputFiles: [{ text: stdin ? 'harness' : script }] }),
}));
vi.mock('./hash', () => ({
    hash: ({ value }: { value: string }): string => `sha of ${value}`,
}));

let script: string;

describe(bundle, () => {
    beforeEach(() => {
        script = 'script';
    });

    it("replaces the task's entry with its script, hashed with the measurement harness", async () => {
        expect(await bundle({ args: { csv: 'csv' }, entry: 'src/run.ts', taskName: 'metric' })).toEqual({
            args: { csv: 'csv' },
            codeSha: 'sha of scriptharness',
            script,
            taskName: 'metric',
        });
    });
});
