import { LABELS } from '../LABELS';

const { FIELD, FIELDS, NOT_ROWS, ROWS } = LABELS;

export function checkRows(actual: unknown, expected: readonly string[][]): undefined | { error: string } {
    if (!Array.isArray(actual)) {
        return { error: NOT_ROWS };
    }
    if (actual.length !== expected.length) {
        return { error: ROWS(expected.length, actual.length) };
    }
    for (const [rowIndex, expectedRow] of expected.entries()) {
        const actualRow: unknown = actual[rowIndex];
        if (!Array.isArray(actualRow) || actualRow.length !== expectedRow.length) {
            return { error: FIELDS(rowIndex + 1, expectedRow.length) };
        }
        const fieldIndex = expectedRow.findIndex((field, index) => actualRow[index] !== field);
        if (fieldIndex !== -1) {
            return { error: FIELD(rowIndex + 1, fieldIndex + 1) };
        }
    }
    return undefined;
}
