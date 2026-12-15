import { findIndex, isEqual } from 'lodash-es';

import { describeThrown, findConnector } from '../../configs';
import { VerifyOutcome } from '../../verify';

import { LABELS } from './LABELS';

const { ROW } = LABELS;

export function run({ csv, expectedRows, packageName }: { csv: string; expectedRows: readonly string[][]; packageName: string }): VerifyOutcome {
    let rows: string[][];
    try {
        rows = findConnector({ packageName })({ csv });
    } catch (thrown) {
        return { error: describeThrown({ thrown }) };
    }
    if (isEqual(rows, expectedRows)) {
        return { passed: true };
    }
    // No mismatch within the expected rows means an extra row.
    const index = findIndex(expectedRows, (row, rowIndex) => !isEqual(rows[rowIndex], row));
    return { error: `${ROW} ${(index === -1 ? expectedRows.length : index) + 1}` };
}
