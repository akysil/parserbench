import { connector } from './connector';

vi.mock('d3-dsv', () => ({
    csvParseRows: (): string[][] => rows,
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
