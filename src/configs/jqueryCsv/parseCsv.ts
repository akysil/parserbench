import { toArrays } from 'jquery-csv';

export function parseCsv({ csv }: { csv: string }): string[][] {
    return toArrays(csv);
}
