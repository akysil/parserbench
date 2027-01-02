import { toArrays } from 'jquery-csv';

export async function parseCsv({ csv }: { csv: string }): Promise<string[][]> {
    return toArrays(csv);
}
