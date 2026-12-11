import { createHash } from 'node:crypto';

export const QUICK_START_DESCRIPTION = 'Includes a "quick start" guide.';

const columns = ['sku', 'title', 'category', 'price', 'currency', 'stock', 'active', 'vendor', 'updated_at', 'description'];
const products = [
    ['Desk lamp', 'Lighting'],
    ['Wall clock', 'Decor'],
    ['Storage basket', 'Storage'],
    ['Ceramic planter', 'Garden'],
];
const vendors = ['Northline', 'Oak Studio', 'Form Works', 'Field Supply'];
const descriptions = [
    '',
    '',
    QUICK_START_DESCRIPTION,
    'Unpack before use.\nKeep the box for storage.',
    'Store upright.\r\nKeep dry.',
    'Label reads "small, fragile".\nHandle with care.',
];

export function buildCatalogFixture(rowCount = 100_000): { csv: string; expectedRows: string[][]; fixtureSha: string } {
    if (!Number.isSafeInteger(rowCount) || rowCount < 0) {
        throw new RangeError('rowCount must be a nonnegative safe integer');
    }

    const expectedRows = [columns.slice()];

    for (let index = 0; index < rowCount; index++) {
        const scenario = index % 100;
        const id = index + 1;
        const [product, category] = products[index % products.length];
        const title = scenario === 2 ? `${product} ${id}, small` : `${product} ${id}`;
        const vendor = scenario === 2 ? '東京照明 💡' : vendors[Math.floor(index / products.length) % vendors.length];

        expectedRows.push([
            scenario < 2 ? '' : String(id).padStart(6, '0'),
            title,
            category,
            ((((index * 37) % 14_900) + 100) / 100).toFixed(2),
            'USD',
            String((index * 13) % 500),
            String(index % 11 !== 0),
            vendor,
            `2026-01-${String((index % 31) + 1).padStart(2, '0')}`,
            descriptions[scenario] ?? 'Wipe clean with a damp cloth.',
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
