import { parseCsv } from './parseCsv';

vi.mock('@portable/csv', () => ({
    decode: (): string[][] => rows,
}));

let rows: string[][];

describe(parseCsv, () => {
    beforeEach(() => {
        rows = [['a'], ['1']];
    });

    it('returns rows', async () => {
        expect(await parseCsv({ csv: 'csv' })).toBe(rows);
    });
});
