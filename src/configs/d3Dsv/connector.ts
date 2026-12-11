import { csvParseRows } from 'd3-dsv';

export function connector(csv: string): string[][] {
    return csvParseRows(csv);
}
