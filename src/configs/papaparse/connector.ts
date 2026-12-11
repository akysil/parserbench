import { parse } from 'papaparse';

export function connector(csv: string): string[][] {
    return parse<string[]>(csv).data;
}
