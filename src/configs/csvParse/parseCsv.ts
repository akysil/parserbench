import { parse } from 'csv-parse/browser/esm/sync';

export function parseCsv({ csv }: { csv: string }): string[][] {
    return parse(csv);
}
