import { run } from './run';

vi.mock('../../configs', () => ({
    describeThrown: ({ thrown }: { thrown: unknown }): string => `described ${String(thrown)}`,
    findConnector: (): (() => string[][]) => connector,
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
            'row 2',
        ],
        ['a missing row', [['a', 'b']], 'row 2'],
        ['an extra row', [...rows, ['e', 'f']], 'row 3'],
    ])('reports the first wrong row for %s', (_, actual, error) => {
        connector = (): string[][] => actual;
        expect(run({ csv, expectedRows: rows, packageName: 'a' })).toEqual({ error });
    });

    it('reports what the connector threw', () => {
        connector = (): never => {
            throw new Error('bad CSV');
        };
        expect(run({ csv, expectedRows: rows, packageName: 'a' })).toEqual({ error: 'described Error: bad CSV' });
    });
});
