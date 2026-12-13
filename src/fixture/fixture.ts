import { createHash } from 'node:crypto';

import { CONFIG } from './CONFIG';
import { DATA } from './DATA';
import { encodeRow } from './helpers';
import { Fixture } from './models';

const { CASE_PERIOD, ROW_COUNT } = CONFIG;
const { CASES, COLUMNS, CURRENCY, PLAIN, PRODUCTS, UPDATED_MONTH, VENDORS } = DATA;
const { length: productCount } = PRODUCTS;
const { length: vendorCount } = VENDORS;

export function fixture(count: number = ROW_COUNT): Fixture {
    const expectedRows: string[][] = [[...COLUMNS]];
    let csv = encodeRow(COLUMNS);

    for (let index = 0; index < count; index++) {
        const { description, emptySku, quote, titleSuffix, vendor } = CASES[index % CASE_PERIOD] ?? PLAIN;
        const id = index + 1;
        const [product, category] = PRODUCTS[index % productCount];

        const row = [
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
        ];
        expectedRows.push(row);
        csv += encodeRow(row, quote);
    }

    const fixtureSha = createHash('sha256').update(csv, 'utf8').digest('hex').slice(0, 12);

    return { csv, expectedRows, fixtureSha };
}
