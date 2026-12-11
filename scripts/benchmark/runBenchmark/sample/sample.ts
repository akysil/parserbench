import type { Config } from '../../../../src/configs/Config';

export type Sample = { batchParseTime: number } | { error: string };

export function sample(connector: Config['connector'], csv: string, expectedRows: string[][]): Sample {
    let rows: string[][];
    let batchParseTime: number;
    try {
        const start = performance.now();
        rows = connector(csv);
        batchParseTime = performance.now() - start;
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        return { error: `throws: ${message}` };
    }

    return checkRows(rows, expectedRows) ?? { batchParseTime };
}

function checkRows(actual: string[][], expected: string[][]): undefined | { error: string } {
    if (!Array.isArray(actual)) {
        return { error: 'expected rows' };
    }
    if (actual.length !== expected.length) {
        return { error: `rows: expected ${expected.length}, got ${actual.length}` };
    }

    for (const [rowIndex, expectedRow] of expected.entries()) {
        const actualRow = actual[rowIndex];
        if (!Array.isArray(actualRow) || actualRow.length !== expectedRow.length) {
            return { error: `row ${rowIndex + 1}: expected ${expectedRow.length} fields` };
        }
        for (const [fieldIndex, expectedField] of expectedRow.entries()) {
            if (actualRow[fieldIndex] !== expectedField) {
                return { error: `row ${rowIndex + 1}, field ${fieldIndex + 1}` };
            }
        }
    }
    return undefined;
}
