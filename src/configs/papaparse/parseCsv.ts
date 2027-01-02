import { parse } from 'papaparse';

import { options } from './options';

export async function parseCsv({ csv }: { csv: string }): Promise<string[][]> {
    const { data } = parse<string[]>(csv, options);
    return data;
}
