const pagePath = '/page.js';

export const CONSTANTS = {
    CSV_PATH: '/fixture.csv',
    HEADERS: { 'Cross-Origin-Embedder-Policy': 'require-corp', 'Cross-Origin-Opener-Policy': 'same-origin' },
    LAUNCH_ARGS: ['--js-flags=--expose-gc'],
    ORIGIN: 'https://parserbench.test',
    PAGE_HTML: `<!doctype html><script type="module" src="${pagePath}"></script>`,
    PAGE_PATH: pagePath,
    ROWS_PATH: '/rows.json',
} as const;
