import { run } from './run';

vi.mock('../../configs', () => ({
    describeThrown: ({ thrown }: { thrown: unknown }): string => `described ${String(thrown)}`,
    findConnector: ({ packageName }: { packageName: string }): (() => string[][]) => {
        if (packageName !== 'a') throw new Error(`No package named ${packageName}`);
        return connector;
    },
}));

const csv = 'a,b\r\nc,d\r\n';
const rows = [
    ['a', 'b'],
    ['c', 'd'],
];
let connector: () => string[][];

describe(run, () => {
    beforeEach(() => {
        connector = (): string[][] => rows;
    });

    it('passes matching rows', () => {
        expect(run({ csv, expectedRows: rows, packageName: 'a' })).toEqual({ passed: true });
    });

    it.each([
        [
            'a wrong field',
            [
                ['a', 'b'],
                ['c', 'x'],
            ],
            2,
        ],
        ['a missing row', [['a', 'b']], 2],
        ['an extra row', [...rows, ['e', 'f']], 3],
    ])('reports the first wrong row for %s', (_, actual, row) => {
        connector = (): string[][] => actual;
        expect(run({ csv, expectedRows: rows, packageName: 'a' })).toEqual({ error: 'mismatch', row });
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
