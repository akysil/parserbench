import { findIndex, isEqual } from 'lodash-es';

import { Config } from '../../configs';

import { LABELS } from './LABELS';
import { Sample } from './models';

const { ROW, THROWS } = LABELS;

export function sample(connector: Config['connector'], csv: string, expectedRows: readonly string[][]): Sample {
    try {
        const start = performance.now();
        const rows = connector(csv);
        const batchParseTime = performance.now() - start;
        if (isEqual(rows, expectedRows)) {
            return { batchParseTime };
        }
        // No mismatch within the expected rows means an extra row.
        const index = findIndex(expectedRows, (row, rowIndex) => !isEqual(rows[rowIndex], row));
        return { error: ROW((index === -1 ? expectedRows.length : index) + 1) };
    } catch (error) {
        return { error: THROWS(error instanceof Error ? error.message : String(error)) };
    }
}
