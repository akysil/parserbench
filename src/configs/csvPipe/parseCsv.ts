import { parse } from 'csv-pipe';

import { options } from './options';

export function parseCsv({ csv }: { csv: string }): string[][] {
    return parse(csv, options);
}
