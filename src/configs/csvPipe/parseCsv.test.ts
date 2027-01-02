import { parseCsv } from './parseCsv';

vi.mock('csv-pipe', () => ({
    parse: (_: string, { header = true }: { header?: boolean } = {}): unknown[] => (header ? [{ a: 1 }] : rows),
}));

let rows: string[][];

describe(parseCsv, () => {
    beforeEach(() => {
        rows = [['a'], ['1']];
    });

    it('returns rows as arrays of strings', () => {
        expect(parseCsv({ csv: 'csv' })).toBe(rows);
    });
});
