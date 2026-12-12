export const LABELS = {
    ROW: (row: number): string => `row ${row}`,
    SETUP_FAILED: 'Page setup failed for',
    THROWS: (message: string): string => `throws: ${message}`,
} as const;
