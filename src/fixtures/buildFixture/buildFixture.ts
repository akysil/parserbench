import { createHash } from 'node:crypto';

import { CONSTANTS } from './CONSTANTS';

const { CASE_PERIOD, CASES, COLUMNS, CURRENCY, PLAIN, PRODUCTS, ROW_COUNT, UPDATED_MONTH, VENDORS } = CONSTANTS;
const { length: productCount } = PRODUCTS;
const { length: vendorCount } = VENDORS;

export function buildFixture(count: number = ROW_COUNT): { csv: string; expectedRows: string[][]; fixtureSha: string } {
    const dataRows: string[][] = [];

    for (let index = 0; index < count; index++) {
        const { description, emptySku, titleSuffix, vendor } = CASES[index % CASE_PERIOD] ?? PLAIN;
        const id = index + 1;
        const [product, category] = PRODUCTS[index % productCount];

        dataRows.push([
            emptySku ? '' : String(id).padStart(6, '0'),
            `${product} ${id}${titleSuffix}`,
            category,
            ((((index * 37) % 14_900) + 100) / 100).toFixed(2),
            CURRENCY,
            String((index * 13) % 500),
            String(index % 11 !== 0),
            vendor ?? VENDORS[Math.floor(index / productCount) % vendorCount],
            `${UPDATED_MONTH}-${String((index % 31) + 1).padStart(2, '0')}`,
            description,
        ]);
    }

    const expectedRows = [[...COLUMNS], ...dataRows];
    const csv =
        encodeRow(COLUMNS) +
        dataRows
            .map((row, index) => {
                const { quote } = CASES[index % CASE_PERIOD] ?? PLAIN;
                return encodeRow(row, quote);
            })
            .join('');
    const fixtureSha = createHash('sha256').update(csv, 'utf8').digest('hex').slice(0, 12);

    return { csv, expectedRows, fixtureSha };
}

function encodeRow(row: readonly string[], quote = false): string {
    return row.map((value) => encodeField(value, quote)).join(',') + '\r\n';
}

function encodeField(value: string, quote: boolean): string {
    return quote || /[",\r\n]/.test(value) ? `"${value.replaceAll('"', '""')}"` : value;
}
