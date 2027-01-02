import { parse } from '@vanillaes/csv';

export function parseCsv({ csv }: { csv: string }): string[][] {
    return parse(csv) as string[][];
}
