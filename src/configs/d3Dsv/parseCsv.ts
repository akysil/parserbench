import { csvParseRows } from 'd3-dsv';

export async function parseCsv({ csv }: { csv: string }): Promise<string[][]> {
    return csvParseRows(csv);
}
