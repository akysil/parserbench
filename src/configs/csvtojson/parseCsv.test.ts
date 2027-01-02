import { parseCsv } from './parseCsv';

vi.mock('csvtojson', () => ({
    default: ({ noheader = false, output = 'json' }: { noheader?: boolean; output?: string } = {}): { fromString: () => Promise<unknown[]> } => ({
        fromString: () => Promise.resolve(noheader && output === 'csv' ? rows : [{ a: 1 }]),
    }),
}));

let rows: string[][];

describe(parseCsv, () => {
    beforeEach(() => {
        rows = [['a'], ['1']];
    });

    it('returns rows as arrays of strings', async () => {
        expect(await parseCsv({ csv: 'csv' })).toBe(rows);
    });
});
