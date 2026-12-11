import { createHash } from 'node:crypto';

import { catalogFixtureData } from './catalogFixtureData';

export function buildCatalogFixture(rowCount: number = catalogFixtureData.rowCount): {
    csv: string;
    expectedRows: string[][];
    fixtureSha: string;
} {
    if (!Number.isSafeInteger(rowCount) || rowCount < 0) {
        throw new RangeError('rowCount must be a nonnegative safe integer');
    }

    const { columns, currency, descriptionCases, descriptions, products, smallTitleSuffix, unicodeVendor, updatedMonth, vendors } = catalogFixtureData;
    const expectedRows: string[][] = [[...columns]];

    for (let index = 0; index < rowCount; index++) {
        const scenario = index % 100;
        const id = index + 1;
        const [product, category] = products[index % products.length];
        const title = `${product} ${id}${scenario === 2 ? smallTitleSuffix : ''}`;
        const vendor = scenario === 2 ? unicodeVendor : vendors[Math.floor(index / products.length) % vendors.length];

        expectedRows.push([
            scenario < 2 ? '' : String(id).padStart(6, '0'),
            title,
            category,
            ((((index * 37) % 14_900) + 100) / 100).toFixed(2),
            currency,
            String((index * 13) % 500),
            String(index % 11 !== 0),
            vendor,
            `${updatedMonth}-${String((index % 31) + 1).padStart(2, '0')}`,
            descriptionCases[scenario] ?? descriptions.default,
        ]);
    }

    const csv = expectedRows
        .map((row, index) => {
            const quote = index % 100 === 2;
            return row.map((value) => encodeCell(value, quote)).join(',') + '\r\n';
        })
        .join('');
    const fixtureSha = createHash('sha256').update(csv, 'utf8').digest('hex').slice(0, 12);

    return { csv, expectedRows, fixtureSha };
}

function encodeCell(value: string, quote: boolean): string {
    return quote || /[",\r\n]/.test(value) ? `"${value.replaceAll('"', '""')}"` : value;
}
