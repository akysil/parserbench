import { createHash } from 'node:crypto';

import { CONSTANTS } from './CONSTANTS';

const { casePeriod, cases, columns, currency, plainDescription, products, rowCount, updatedMonth, vendors } = CONSTANTS;
const { length: productCount } = products;
const { length: vendorCount } = vendors;

export function buildFixture(count: number = rowCount): { csv: string; expectedRows: string[][]; fixtureSha: string } {
    const dataRows: string[][] = [];

    for (let index = 0; index < count; index++) {
        const { description = plainDescription, emptySku, titleSuffix = '', vendor } = cases[index % casePeriod] ?? {};
        const id = index + 1;
        const [product, category] = products[index % productCount];

        dataRows.push([
            emptySku ? '' : String(id).padStart(6, '0'),
            `${product} ${id}${titleSuffix}`,
            category,
            ((((index * 37) % 14_900) + 100) / 100).toFixed(2),
            currency,
            String((index * 13) % 500),
            String(index % 11 !== 0),
            vendor ?? vendors[Math.floor(index / productCount) % vendorCount],
            `${updatedMonth}-${String((index % 31) + 1).padStart(2, '0')}`,
            description,
        ]);
    }

    const expectedRows = [[...columns], ...dataRows];
    const csv =
        encodeRow(columns) +
        dataRows
            .map((row, index) => {
                const { quote } = cases[index % casePeriod] ?? {};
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
