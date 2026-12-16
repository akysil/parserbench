import { build } from 'esbuild';

import { Bundle, Task } from './models';
import { sha } from './sha';

export async function bundle<R>({ entry, ...task }: Task<R>): Promise<Bundle<R>> {
    const {
        outputFiles: [{ text: script }],
    } = await build({ bundle: true, entryPoints: [entry], format: 'esm', write: false });
    return { ...task, codeSha: sha({ value: script }), script };
}
