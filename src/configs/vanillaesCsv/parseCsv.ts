import { parse } from '@vanillaes/csv';

export async function parseCsv({ csv }: { csv: string }): Promise<string[][]> {
    return parse(csv) as string[][];
}
