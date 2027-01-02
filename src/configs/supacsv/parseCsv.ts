import { parse } from 'supacsv/sync';

import { options } from './options';

export async function parseCsv({ csv }: { csv: string }): Promise<string[][]> {
    return parse(csv, options);
}
