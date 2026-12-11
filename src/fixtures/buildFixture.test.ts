import { buildFixture } from './buildFixture';

describe('buildFixture', () => {
    it('builds the default fixture for the benchmark', () => {
        const { expectedRows, fixtureSha } = buildFixture();

        expect(expectedRows).toHaveLength(100_001);
        expect(fixtureSha).toBe('66deabb51924');
    });

    it('builds a smaller fixture when tests supply a row count', () => {
        const { csv, expectedRows, fixtureSha } = buildFixture(6);

        expect(csv).toBe(
            [
                'sku,title,category,price,currency,stock,active,vendor,updated_at,description\r\n',
                ',Desk lamp 1,Lighting,1.00,USD,0,false,Northline,2026-01-01,\r\n',
                '"","Wall clock 2","Decor","1.37","USD","13","true","Northline","2026-01-02",""\r\n',
                '000003,"Storage basket 3, small",Storage,1.74,USD,26,true,東京照明 💡,2026-01-03,"Includes a ""quick start"" guide."\r\n',
                '000004,Ceramic planter 4,Garden,2.11,USD,39,true,Northline,2026-01-04,"Unpack before use.\nKeep the box for storage."\r\n',
                '000005,Desk lamp 5,Lighting,2.48,USD,52,true,Oak Studio,2026-01-05,"Store upright.\r\nKeep dry."\r\n',
                '000006,Wall clock 6,Decor,2.85,USD,65,true,Oak Studio,2026-01-06,"Label reads ""small, fragile"".\nHandle with care."\r\n',
            ].join(''),
        );
        expect(expectedRows).toEqual([
            ['sku', 'title', 'category', 'price', 'currency', 'stock', 'active', 'vendor', 'updated_at', 'description'],
            ['', 'Desk lamp 1', 'Lighting', '1.00', 'USD', '0', 'false', 'Northline', '2026-01-01', ''],
            ['', 'Wall clock 2', 'Decor', '1.37', 'USD', '13', 'true', 'Northline', '2026-01-02', ''],
            ['000003', 'Storage basket 3, small', 'Storage', '1.74', 'USD', '26', 'true', '東京照明 💡', '2026-01-03', 'Includes a "quick start" guide.'],
            ['000004', 'Ceramic planter 4', 'Garden', '2.11', 'USD', '39', 'true', 'Northline', '2026-01-04', 'Unpack before use.\nKeep the box for storage.'],
            ['000005', 'Desk lamp 5', 'Lighting', '2.48', 'USD', '52', 'true', 'Oak Studio', '2026-01-05', 'Store upright.\r\nKeep dry.'],
            ['000006', 'Wall clock 6', 'Decor', '2.85', 'USD', '65', 'true', 'Oak Studio', '2026-01-06', 'Label reads "small, fragile".\nHandle with care.'],
        ]);
        expect(fixtureSha).toBe('4e5bc7148320');
    });
});
