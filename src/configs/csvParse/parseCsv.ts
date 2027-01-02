import { parse } from 'csv-parse/browser/esm/sync';

export async function parseCsv({ csv }: { csv: string }): Promise<string[][]> {
    return parse(csv);
}
