import { run } from './run';

vi.mock('../../configs', () => ({
    describeThrown: ({ thrown }: { thrown: unknown }): string => `described ${String(thrown)}`,
    findConnector: ({ packageName }: { packageName: string }): (() => string[][]) => {
        if (packageName !== 'a') throw new Error(`No package named ${packageName}`);
        return connector;
    },
}));

let csv: string;
let rows: string[][];
let connector: () => string[][];

describe(run, () => {
    beforeEach(() => {
        csv = 'a,b\r\nc,d\r\n';
        rows = [
            ['a', 'b'],
            ['c', 'd'],
        ];
        connector = (): string[][] => rows;
    });

    it('passes matching rows', () => {
        expect(run({ csv, expectedRows: rows, packageName: 'a' })).toEqual({ passed: true });
    });

    it('reports the first wrong field’s row', () => {
        connector = (): string[][] => [rows[0], ['c', 'x']];
        expect(run({ csv, expectedRows: rows, packageName: 'a' })).toEqual({ error: 'mismatch', row: 2 });
    });

    it('reports the first missing row', () => {
        connector = (): string[][] => rows.slice(0, 1);
        expect(run({ csv, expectedRows: rows, packageName: 'a' })).toEqual({ error: 'mismatch', row: 2 });
    });

    it('reports the first extra row', () => {
        connector = (): string[][] => [...rows, ['e', 'f']];
        expect(run({ csv, expectedRows: rows, packageName: 'a' })).toEqual({ error: 'mismatch', row: 3 });
    });

    it('reports what the connector threw', () => {
        connector = (): never => {
            throw new Error('bad CSV');
        };
        expect(run({ csv, expectedRows: rows, packageName: 'a' })).toEqual({ detail: 'described Error: bad CSV', error: 'throws' });
    });

    it('throws for an unknown package, a harness bug rather than a package failure', () => {
        expect(() => run({ csv, expectedRows: rows, packageName: 'b' })).toThrow('No package named b');
    });
});
