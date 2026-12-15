import { parse } from 'papaparse';

export function connector({ csv }: { csv: string }): string[][] {
    const { data } = parse<string[]>(csv);
    return data;
}
