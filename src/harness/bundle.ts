import { fileURLToPath } from 'node:url';

import { build } from 'esbuild';

import { sha } from '../sha';

const PAGE = fileURLToPath(new URL('./page/page.browser.ts', import.meta.url));

/** Bundles the page script with the configs module at `configsUrl` in place of `../../configs`. */
export async function bundle(configsUrl: URL): Promise<{ codeSha: string; script: string }> {
    const {
        outputFiles: [{ text: script }],
    } = await build({
        bundle: true,
        entryPoints: [PAGE],
        format: 'esm',
        plugins: [
            {
                name: 'configs',
                setup: (pluginBuild): void => {
                    pluginBuild.onResolve({ filter: /^\.\.\/\.\.\/configs$/ }, () => ({ path: fileURLToPath(configsUrl) }));
                },
            },
        ],
        write: false,
    });
    return { codeSha: sha(script), script };
}
