import { bundle } from './bundle';

vi.mock('esbuild', () => ({
    build: (): Promise<{ outputFiles: { text: string }[] }> => Promise.resolve({ outputFiles: [{ text: script }] }),
}));
vi.mock('./sha', () => ({
    sha: ({ value }: { value: string }): string => `sha of ${value}`,
}));

let script: string;

describe(bundle, () => {
    beforeEach(() => {
        script = 'script';
    });

    it("replaces the task's entry with its script, and the script's hash", async () => {
        expect(await bundle({ args: { csv: 'csv' }, entry: 'src/run.ts', taskName: 'metric' })).toEqual({
            args: { csv: 'csv' },
            codeSha: 'sha of script',
            script,
            taskName: 'metric',
        });
    });
});
