import { parseCsv } from './parseCsv';

vi.mock('csv-parse/browser/esm/sync', () => ({
    parse: (): string[][] => rows,
}));

let rows: string[][];

describe(parseCsv, () => {
    beforeEach(() => {
        rows = [];
    });

    it('returns rows', async () => {
        expect(await parseCsv({ csv: 'csv' })).toBe(rows);
    });
});
