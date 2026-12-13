const stylesheet = 'styles.css';

export const CONSTANTS = {
    INDEX: 'index.html',
    STYLESHEET: stylesheet,
    STYLESHEET_IMPORT: `@import url('./${stylesheet}');`,
} as const;
