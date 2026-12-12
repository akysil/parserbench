import { Config } from '../../configs';

import { checkRows } from './helpers';
import { LABELS } from './LABELS';
import { Sample } from './models';

const { THROWS } = LABELS;

export function sample(connector: Config['connector'], csv: string, expectedRows: readonly string[][]): Sample {
    try {
        const start = performance.now();
        const rows = connector(csv);
        const batchParseTime = performance.now() - start;
        return checkRows(rows, expectedRows) ?? { batchParseTime };
    } catch (error) {
        return { error: THROWS(error instanceof Error ? error.message : String(error)) };
    }
}
