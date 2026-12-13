const stylesheet = 'styles.css';

export const CONSTANTS = {
    INDEX: 'index.html',
    README: 'README.md',
    STYLESHEET: stylesheet,
    STYLESHEET_IMPORT: `@import url('./${stylesheet}');`,
} as const;
