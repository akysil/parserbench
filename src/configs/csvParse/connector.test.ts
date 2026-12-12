import { connector } from './connector';

vi.mock('csv-parse/browser/esm/sync', () => ({
    parse: (): string[][] => rows,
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
