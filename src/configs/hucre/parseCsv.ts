import { parseCsv as parse } from 'hucre/csv';

export function parseCsv({ csv }: { csv: string }): string[][] {
    return parse(csv) as string[][];
}
