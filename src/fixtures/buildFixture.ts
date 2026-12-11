import { createHash } from 'node:crypto';

import { fixtureData } from './fixtureData';

export function buildFixture(rowCount: number = fixtureData.rowCount): { csv: string; expectedRows: string[][]; fixtureSha: string } {
    const { casePeriod, cases, columns, currency, plainDescription, products, updatedMonth, vendors } = fixtureData;
    const dataRows: string[][] = [];

    for (let index = 0; index < rowCount; index++) {
        const rowCase = cases[index % casePeriod];
        const id = index + 1;
        const [product, category] = products[index % products.length];

        dataRows.push([
            rowCase?.emptySku ? '' : String(id).padStart(6, '0'),
            `${product} ${id}${rowCase?.titleSuffix ?? ''}`,
            category,
            ((((index * 37) % 14_900) + 100) / 100).toFixed(2),
            currency,
            String((index * 13) % 500),
            String(index % 11 !== 0),
            rowCase?.vendor ?? vendors[Math.floor(index / products.length) % vendors.length],
            `${updatedMonth}-${String((index % 31) + 1).padStart(2, '0')}`,
            rowCase?.description ?? plainDescription,
        ]);
    }

    const expectedRows = [[...columns], ...dataRows];
    const csv = encodeRow(columns) + dataRows.map((row, index) => encodeRow(row, cases[index % casePeriod]?.quote)).join('');
    const fixtureSha = createHash('sha256').update(csv, 'utf8').digest('hex').slice(0, 12);

    return { csv, expectedRows, fixtureSha };
}

function encodeRow(row: readonly string[], quote = false): string {
    return row.map((value) => encodeField(value, quote)).join(',') + '\r\n';
}

function encodeField(value: string, quote: boolean): string {
    return quote || /[",\r\n]/.test(value) ? `"${value.replaceAll('"', '""')}"` : value;
}
