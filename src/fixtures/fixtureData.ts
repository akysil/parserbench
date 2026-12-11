interface RowCase {
    description: string;
    emptySku?: boolean;
    quote?: boolean;
    titleSuffix?: string;
    vendor?: string;
}

const commaTitleSuffix = ', small';
const unquotedEmptyFields = { description: '', emptySku: true };
const quotedEmptyFields = { ...unquotedEmptyFields, quote: true };
const quotedCommaAndUnicode = {
    description: 'Includes a "quick start" guide.',
    titleSuffix: commaTitleSuffix,
    vendor: '東京照明 💡',
};
const embeddedLf = { description: 'Unpack before use.\nKeep the box for storage.' };
const embeddedCrLf = { description: 'Store upright.\r\nKeep dry.' };
const combined = { description: 'Label reads "small, fragile".\nHandle with care.' };
const cases: readonly (RowCase | undefined)[] = [unquotedEmptyFields, quotedEmptyFields, quotedCommaAndUnicode, embeddedLf, embeddedCrLf, combined];

export const fixtureData = {
    casePeriod: 100,
    cases,
    columns: ['sku', 'title', 'category', 'price', 'currency', 'stock', 'active', 'vendor', 'updated_at', 'description'],
    currency: 'USD',
    plainDescription: 'Wipe clean with a damp cloth.',
    products: [
        ['Desk lamp', 'Lighting'],
        ['Wall clock', 'Decor'],
        ['Storage basket', 'Storage'],
        ['Ceramic planter', 'Garden'],
    ],
    rowCount: 100_000,
    updatedMonth: '2026-01',
    vendors: ['Northline', 'Oak Studio', 'Form Works', 'Field Supply'],
} as const;
