import { connector } from './connector';

vi.mock('udsv', () => ({
    inferSchema: (_: string, { header }: { header: (rows: string[][]) => string[][] }): { skip: number } => ({ skip: header(rows).length }),
    initParser: ({ skip }: { skip: number }): { stringArrs: () => string[][] } => ({ stringArrs: () => rows.slice(skip) }),
}));

let rows: string[][];

describe(connector, () => {
    beforeEach(() => {
        rows = [['a'], ['1']];
    });

    it('returns every row, including the header', () => {
        expect(connector({ csv: 'csv' })).toEqual(rows);
    });
});
