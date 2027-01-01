import { connector } from './connector';

vi.mock('papaparse', () => ({
    parse: (_: string, { skipEmptyLines }: { skipEmptyLines?: boolean } = {}): { data: string[][] } => ({ data: skipEmptyLines ? rows : [...rows, ['']] }),
}));

let rows: string[][];

describe(connector, () => {
    beforeEach(() => {
        rows = [['a'], ['1']];
    });

    it('returns rows without the empty one after the final line break', () => {
        expect(connector({ csv: 'csv' })).toEqual(rows);
    });
});
