import { parseCsv } from './parseCsv';

vi.mock('papaparse', () => ({
    parse: (_: string, { skipEmptyLines }: { skipEmptyLines?: boolean } = {}): { data: string[][] } => ({ data: skipEmptyLines ? rows : [...rows, ['']] }),
}));

let rows: string[][];

describe(parseCsv, () => {
    beforeEach(() => {
        rows = [['a'], ['1']];
    });

    it('returns rows without the empty one after the final line break', async () => {
        expect(await parseCsv({ csv: 'csv' })).toEqual(rows);
    });
});
