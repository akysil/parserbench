const plain = { description: 'Wipe clean with a damp cloth.', emptySku: false, quote: false, titleSuffix: '', vendor: undefined } as const;
const commaTitleSuffix = ', small';
const unquotedEmptyFields = { ...plain, description: '', emptySku: true };
const quotedEmptyFields = { ...unquotedEmptyFields, quote: true };
const quotedCommaAndUnicode = {
    ...plain,
    description: 'Includes a "quick start" guide.',
    titleSuffix: commaTitleSuffix,
    vendor: '東京照明 💡',
};
const embeddedLf = { ...plain, description: 'Unpack before use.\nKeep the box for storage.' };
const embeddedCrLf = { ...plain, description: 'Store upright.\r\nKeep dry.' };
const combined = { ...plain, description: 'Label reads "small, fragile".\nHandle with care.' };

export const CONSTANTS = {
    casePeriod: 100,
    cases: [unquotedEmptyFields, quotedEmptyFields, quotedCommaAndUnicode, embeddedLf, embeddedCrLf, combined],
    columns: ['sku', 'title', 'category', 'price', 'currency', 'stock', 'active', 'vendor', 'updated_at', 'description'],
    currency: 'USD',
    plain,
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
