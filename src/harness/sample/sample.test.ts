import type { Config } from '../../configs/Config';

import { sample } from './sample';

const csv = 'a,b\r\nc,d\r\n';
const rows = [
    ['a', 'b'],
    ['c', 'd'],
];

it('times only the connector call', () => {
    vi.spyOn(performance, 'now').mockReturnValueOnce(10).mockReturnValueOnce(13).mockReturnValue(99);
    expect(sample(() => rows, csv, rows)).toEqual({ batchParseTime: 3 });
});

it.each([
    ['a non-array result', null, 'expected rows'],
    ['a missing row', [['a', 'b']], 'rows: expected 2, got 1'],
    ['a non-array row', [['a', 'b'], 'cd'], 'row 2: expected 2 fields'],
    ['a missing field', [['a', 'b'], ['c']], 'row 2: expected 2 fields'],
    [
        'a wrong field',
        [
            ['a', 'b'],
            ['c', 'x'],
        ],
        'row 2, field 2',
    ],
])('reports %s', (_, actual, error) => {
    expect(sample((() => actual) as Config['connector'], csv, rows)).toEqual({ error });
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
