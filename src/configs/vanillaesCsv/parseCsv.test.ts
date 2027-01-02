import { parseCsv } from './parseCsv';

vi.mock('@vanillaes/csv', () => ({
    parse: (): string[][] => rows,
}));

let rows: string[][];

describe(parseCsv, () => {
    beforeEach(() => {
        rows = [['a'], ['1']];
    });

    it('returns rows', () => {
        expect(parseCsv({ csv: 'csv' })).toBe(rows);
    });
});
