import { parseCsv } from './parseCsv';

vi.mock('udsv', () => ({
    inferSchema: (_: string, { header }: { header: (rows: string[][]) => string[][] }): { skip: number } => ({ skip: header(rows).length }),
    initParser: ({ skip }: { skip: number }): { stringArrs: () => string[][] } => ({ stringArrs: () => rows.slice(skip) }),
}));

let rows: string[][];

describe(parseCsv, () => {
    beforeEach(() => {
        rows = [['a'], ['1']];
    });

    it('returns every row, including the header', async () => {
        expect(await parseCsv({ csv: 'csv' })).toEqual(rows);
    });
});
