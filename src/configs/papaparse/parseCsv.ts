import { parse } from 'papaparse';

import { options } from './options';

export function parseCsv({ csv }: { csv: string }): string[][] {
    const { data } = parse<string[]>(csv, options);
    return data;
}
