import { parse } from 'papaparse';

import { CONFIG } from './CONFIG';

const { OPTIONS } = CONFIG;

export function connector({ csv }: { csv: string }): string[][] {
    const { data } = parse<string[]>(csv, OPTIONS);
    return data;
}
