import { createHash } from 'node:crypto';

import { parse } from 'csv-parse/sync';

import { buildCatalogFixture, QUICK_START_DESCRIPTION } from './buildCatalogFixture';

describe('buildCatalogFixture', () => {
    it('generates the same rows, CSV, and hash for the same row count', () => {
        const fixture = buildCatalogFixture(6);
        const { csv, expectedRows, fixtureSha } = fixture;

        expect(buildCatalogFixture(6)).toEqual(fixture);
        expect(expectedRows).toHaveLength(7);
        expect(fixtureSha).toBe(createHash('sha256').update(Buffer.from(csv, 'utf8')).digest('hex').slice(0, 12));
        expect(buildCatalogFixture(5).fixtureSha).not.toBe(fixtureSha);
    });

    it('encodes the documented CSV cases and preserves exact field values', () => {
        const { csv, expectedRows } = buildCatalogFixture(6);

        expect(csv).toContain('\r\n,Desk lamp 1,Lighting,1.00,USD,0,false,Northline,2026-01-01,\r\n');
        expect(csv).toContain('\r\n"","Wall clock 2","Decor","1.37","USD","13","true","Northline","2026-01-02",""\r\n');
        expect(csv).toContain('000003,"Storage basket 3, small",Storage,1.74,USD,26,true,東京照明 💡');
        expect(csv).toContain(`"${QUICK_START_DESCRIPTION.replaceAll('"', '""')}"\r\n`);
        expect(csv).toContain('"Unpack before use.\nKeep the box for storage."\r\n');
        expect(csv).toContain('"Store upright.\r\nKeep dry."\r\n');
        expect(csv.endsWith('"Label reads ""small, fragile"".\nHandle with care."\r\n')).toBe(true);
        expect(parse(csv)).toEqual(expectedRows);
    });

    it('generates 100,000 data rows plus a header by default', () => {
        expect(buildCatalogFixture().expectedRows).toHaveLength(100_001);
    });

    it.each([-1, 0.5])('rejects an invalid row count of %s', (rowCount) => {
        expect(() => buildCatalogFixture(rowCount)).toThrow(RangeError);
    });
});
