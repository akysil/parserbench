import { findIndex, isEqual } from 'lodash-es';

import { describeThrown, findConnector } from '../../configs';
import { VerifyOutcome } from '../../models';

export async function run({ csv, expectedRows, packageName }: { csv: string; expectedRows: readonly string[][]; packageName: string }): Promise<VerifyOutcome> {
    const connector = findConnector({ packageName });
    let rows: string[][];
    try {
        rows = await connector({ csv });
    } catch (thrown) {
        return { detail: describeThrown({ thrown }), error: 'throws' };
    }
    if (isEqual(rows, expectedRows)) {
        return { passed: true };
    }
    // No mismatch within the expected rows means an extra row.
    const index = findIndex(expectedRows, (row, rowIndex) => !isEqual(rows[rowIndex], row));
    return { error: 'mismatch', row: (index === -1 ? expectedRows.length : index) + 1 };
}
