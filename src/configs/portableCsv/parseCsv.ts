import { decode } from '@portable/csv';

export function parseCsv({ csv }: { csv: string }): string[][] {
    return decode(csv);
}
