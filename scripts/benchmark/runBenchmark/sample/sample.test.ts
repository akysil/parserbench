import type { Config } from '../../../../src/configs/Config';

import { sample } from './sample';

const csv = 'a,b\r\nc,d\r\n';
const rows = [
    ['a', 'b'],
    ['c', 'd'],
];

it('times the connector for matching rows', () => {
    using clock = vi.spyOn(performance, 'now').mockReturnValueOnce(10).mockReturnValueOnce(13);
    const connector = vi.fn(() => rows);
    expect(sample(connector, csv, rows)).toEqual({ batchParseTime: 3 });
    expect(connector).toHaveBeenCalledExactlyOnceWith(csv);
    expect(clock).toHaveBeenCalledTimes(2);
});

it.each([
    ['a non-array result', null, 'expected rows'],
    ['missing rows', [['a', 'b']], 'rows: expected 2, got 1'],
    ['a non-array row', [['a', 'b'], 'cd'], 'row 2: expected 2 fields'],
    ['missing fields', [['a', 'b'], ['c']], 'row 2: expected 2 fields'],
    [
        'a wrong field',
        [
            ['a', 'b'],
            ['c', 'wrong'],
        ],
        'row 2, field 2',
    ],
])('reports %s', (_, actual, error) => {
    const connector = vi.fn().mockReturnValue(actual) as Config['connector'];
    expect(sample(connector, csv, rows)).toEqual({ error });
});

it('reports a thrown error message', () => {
    expect(
        sample(
            () => {
                throw new Error('bad CSV');
            },
            csv,
            rows,
        ),
    ).toEqual({ error: 'throws: bad CSV' });
});

it('reports a thrown string', () => {
    const connector = vi.fn().mockImplementation(() => {
        // eslint-disable-next-line @typescript-eslint/only-throw-error, no-throw-literal
        throw 'bad CSV';
    });
    expect(sample(connector, csv, rows)).toEqual({ error: 'throws: bad CSV' });
});
