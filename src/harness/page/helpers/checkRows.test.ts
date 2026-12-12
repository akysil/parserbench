import { checkRows } from './checkRows';

const rows = [
    ['a', 'b'],
    ['c', 'd'],
];

describe(checkRows, () => {
    it('accepts matching rows', () => {
        expect(checkRows(rows, rows)).toBeUndefined();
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
        expect(checkRows(actual, rows)).toEqual({ error });
    });
});
