import { parseCsv } from './parseCsv';

vi.mock('csv-parse/browser/esm/sync', () => ({
    parse: (): string[][] => rows,
}));

let rows: string[][];

describe(parseCsv, () => {
    beforeEach(() => {
        rows = [];
    });

    it('returns rows', () => {
        expect(parseCsv({ csv: 'csv' })).toBe(rows);
    });
});
