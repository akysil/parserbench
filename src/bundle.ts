import { build } from 'esbuild';

import { sha } from './sha';
import { Bundle, Task } from './trial';

export async function bundle({ entry, ...task }: Task): Promise<Bundle> {
    const {
        outputFiles: [{ text: script }],
    } = await build({ bundle: true, entryPoints: [entry], format: 'esm', write: false });
    return { ...task, codeSha: sha({ value: script }), script };
}
