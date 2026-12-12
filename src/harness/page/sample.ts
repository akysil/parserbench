import type { Config } from '../../configs/Config';

import { checkRows } from './checkRows';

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
