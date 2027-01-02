import { csvParseRows } from 'd3-dsv';

export function parseCsv({ csv }: { csv: string }): string[][] {
    return csvParseRows(csv);
}
