import { parse } from 'supacsv/sync';

import { options } from './options';

export function parseCsv({ csv }: { csv: string }): string[][] {
    return parse(csv, options);
}
