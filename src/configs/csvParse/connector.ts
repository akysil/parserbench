import { parse } from 'csv-parse/browser/esm/sync';

export function connector({ csv }: { csv: string }): string[][] {
    return parse(csv);
}
