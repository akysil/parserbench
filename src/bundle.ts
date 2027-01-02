import { fileURLToPath } from 'node:url';

import { build } from 'esbuild';

import { hash } from './hash';
import { Bundle, Task } from './models';

// Code that shapes the numbers: rounds, order, median, timeout, launch flags.
const harness = build({
    bundle: true,
    external: ['playwright', 'zod'],
    format: 'esm',
    minify: true,
    platform: 'node',
    stdin: { contents: "export * from './trial'; export * from './runtimes';", resolveDir: fileURLToPath(new URL('.', import.meta.url)) },
    write: false,
});

export async function bundle<R>({ entry, ...task }: Task<R>): Promise<Bundle<R>> {
    const [
        {
            outputFiles: [{ text: script }],
        },
        {
            outputFiles: [{ text: harnessScript }],
        },
    ] = await Promise.all([build({ bundle: true, entryPoints: [entry], format: 'esm', write: false }), harness]);
    return { ...task, codeSha: hash({ value: script + harnessScript }), script };
}
