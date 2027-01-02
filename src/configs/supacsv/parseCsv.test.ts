import { parseCsv } from './parseCsv';

vi.mock('supacsv/sync', () => ({
    parse: (_: string, { cast = true, header = true }: { cast?: boolean; header?: boolean } = {}): unknown[] => (cast || header ? [{ a: 1 }] : rows),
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
