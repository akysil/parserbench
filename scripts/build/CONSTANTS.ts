const stylesheet = 'styles.css';

export const CONSTANTS = {
    CODE_ICON:
        '<svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 6-6 6 6 6M16 6l6 6-6 6" /></svg>',
    INDEX: 'index.html',
    README: 'README.md',
    RESULTS: '<!-- results -->',
    STYLESHEET: stylesheet,
    STYLESHEET_IMPORT: `@import url('./${stylesheet}');`,
} as const;
