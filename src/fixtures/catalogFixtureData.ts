const descriptions = {
    combined: 'Label reads "small, fragile".\nHandle with care.',
    default: 'Wipe clean with a damp cloth.',
    embeddedCrLf: 'Store upright.\r\nKeep dry.',
    embeddedLf: 'Unpack before use.\nKeep the box for storage.',
    escapedQuotes: 'Includes a "quick start" guide.',
};

export const catalogFixtureData = {
    columns: ['sku', 'title', 'category', 'price', 'currency', 'stock', 'active', 'vendor', 'updated_at', 'description'],
    currency: 'USD',
    descriptionCases: ['', '', descriptions.escapedQuotes, descriptions.embeddedLf, descriptions.embeddedCrLf, descriptions.combined],
    descriptions,
    products: [
        ['Desk lamp', 'Lighting'],
        ['Wall clock', 'Decor'],
        ['Storage basket', 'Storage'],
        ['Ceramic planter', 'Garden'],
    ],
    rowCount: 100_000,
    smallTitleSuffix: ', small',
    unicodeVendor: '東京照明 💡',
    updatedMonth: '2026-01',
    vendors: ['Northline', 'Oak Studio', 'Form Works', 'Field Supply'],
} as const;
