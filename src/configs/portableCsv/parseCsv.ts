import { decode } from '@portable/csv';

export async function parseCsv({ csv }: { csv: string }): Promise<string[][]> {
    return decode(csv);
}
