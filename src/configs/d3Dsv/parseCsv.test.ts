import { parseCsv } from './parseCsv';

vi.mock('d3-dsv', () => ({
    csvParseRows: (): string[][] => rows,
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
