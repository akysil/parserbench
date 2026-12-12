import { csvParseRows } from 'd3-dsv';

export function connector({ csv }: { csv: string }): string[][] {
    return csvParseRows(csv);
}
