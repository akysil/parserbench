const pagePath = '/page.js';

export const CONSTANTS = {
    CRASH: 'crash',
    HEADERS: { 'Cross-Origin-Embedder-Policy': 'require-corp', 'Cross-Origin-Opener-Policy': 'same-origin' },
    LAUNCH_ARGS: ['--js-flags=--expose-gc'],
    ORIGIN: 'https://parserbench.test',
    // The runtime's own global: the page holds the entry's exports.
    PAGE_HTML: `<!doctype html><script type="module">import * as entry from '${pagePath}'; globalThis.entry = entry;</script>`,
    PAGE_PATH: pagePath,
    TIMEOUT: 'timeout',
} as const;
