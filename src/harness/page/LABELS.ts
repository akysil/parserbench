export const LABELS = {
    FIELD: (row: number, field: number): string => `row ${row}, field ${field}`,
    FIELDS: (row: number, expected: number): string => `row ${row}: expected ${expected} fields`,
    NOT_ROWS: 'expected rows',
    ROWS: (expected: number, actual: number): string => `rows: expected ${expected}, got ${actual}`,
    SETUP_FAILED: 'Page setup failed for',
    THROWS: (message: string): string => `throws: ${message}`,
} as const;
