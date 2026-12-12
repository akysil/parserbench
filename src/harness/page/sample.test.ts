import { sample } from './sample';

const csv = 'a,b\r\nc,d\r\n';
const rows = [
    ['a', 'b'],
    ['c', 'd'],
];

describe(sample, () => {
    it('times only the connector call', () => {
        vi.spyOn(performance, 'now').mockReturnValueOnce(10).mockReturnValueOnce(13).mockReturnValue(99);
        expect(sample(() => rows, csv, rows)).toEqual({ batchParseTime: 3 });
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
        expect(sample(() => actual, csv, rows)).toEqual({ error });
    });

    it.each([
        ['an error', new Error('bad CSV')],
        ['a non-error', 'bad CSV'],
    ])('reports a thrown %s', (_, thrown) => {
        const connector = (): never => {
            // eslint-disable-next-line @typescript-eslint/only-throw-error -- Connectors may throw anything.
            throw thrown;
        };
        expect(sample(connector, csv, rows)).toEqual({ error: 'throws: bad CSV' });
    });
});
