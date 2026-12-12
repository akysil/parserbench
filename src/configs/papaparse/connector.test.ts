import { connector } from './connector';

vi.mock('papaparse', () => ({
    parse: (): { data: string[][] } => ({ data: rows }),
}));

let rows: string[][];

describe(`${connector.name}`, () => {
    beforeEach(() => {
        rows = [];
    });

    it('returns rows', () => {
        expect(connector('csv')).toBe(rows);
    });
});
