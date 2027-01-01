import { parse } from 'papaparse';

import { options } from './options';

export function connector({ csv }: { csv: string }): string[][] {
    const { data } = parse<string[]>(csv, options);
    return data;
}
