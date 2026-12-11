import type { Config } from '../../configs/Config';

export type Sample = { batchParseTime: number } | { error: string };

export function sample(connector: Config['connector'], csv: string, expectedRows: readonly string[][]): Sample {
    try {
        const start = performance.now();
        const rows = connector(csv);
        const batchParseTime = performance.now() - start;
        return checkRows(rows, expectedRows) ?? { batchParseTime };
    } catch (error) {
        return { error: `throws: ${error instanceof Error ? error.message : String(error)}` };
    }
}

function checkRows(actual: unknown, expected: readonly string[][]): undefined | { error: string } {
    if (!Array.isArray(actual)) {
        return { error: 'expected rows' };
    }
    if (actual.length !== expected.length) {
        return { error: `rows: expected ${expected.length}, got ${actual.length}` };
    }
    for (const [rowIndex, expectedRow] of expected.entries()) {
        const actualRow: unknown = actual[rowIndex];
        if (!Array.isArray(actualRow) || actualRow.length !== expectedRow.length) {
            return { error: `row ${rowIndex + 1}: expected ${expectedRow.length} fields` };
        }
        const fieldIndex = expectedRow.findIndex((field, index) => actualRow[index] !== field);
        if (fieldIndex !== -1) {
            return { error: `row ${rowIndex + 1}, field ${fieldIndex + 1}` };
        }
    }
    return undefined;
}
