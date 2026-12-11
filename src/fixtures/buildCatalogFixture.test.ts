import { createHash } from 'node:crypto';

import { parse } from 'csv-parse/sync';

import { buildCatalogFixture } from './buildCatalogFixture';
import { catalogFixtureData } from './catalogFixtureData';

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
        const { descriptionCases, descriptions, unicodeVendor } = catalogFixtureData;
        const [, plainRow, quotedRow, commaRow] = csv.split('\r\n', 4);

        expect(plainRow).toMatch(/^,.+,$/);
        expect(quotedRow).toMatch(/^"","[^",]+",.+,""$/);
        expect(commaRow).toMatch(/^000003,"[^"]+,[^"]+",/);
        expect(commaRow).toContain(unicodeVendor);
        expect(csv).toMatch(/""[^",\r\n]+""/);
        expect(csv).toContain(`"${descriptions.embeddedLf}"\r\n`);
        expect(csv).toContain(`"${descriptions.embeddedCrLf}"\r\n`);
        expect(csv.endsWith('\r\n')).toBe(true);
        expect(expectedRows.slice(1).map((row) => row.at(-1))).toEqual(descriptionCases);
        expect(parse(csv)).toEqual(expectedRows);
    });

    it('generates 100,000 data rows plus a header by default', () => {
        expect(buildCatalogFixture().expectedRows).toHaveLength(100_001);
    });

    it.each([-1, 0.5])('rejects an invalid row count of %s', (rowCount) => {
        expect(() => buildCatalogFixture(rowCount)).toThrow(RangeError);
    });
});
