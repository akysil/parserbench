import { inferSchema, initParser } from 'udsv';

import { connector } from './connector';

vi.mock('udsv');

it('returns string arrays from a header-less schema', () => {
    const rows = [['a']];
    const schema = {} as ReturnType<typeof inferSchema>;
    const stringArrs = vi.fn(() => rows);
    vi.mocked(inferSchema).mockReturnValue(schema);
    vi.mocked(initParser).mockReturnValue({ stringArrs } as never);
    expect(connector('csv')).toBe(rows);
    const [[csv, { header } = {}]] = vi.mocked(inferSchema).mock.calls;
    expect([csv, header?.([['a']])]).toEqual(['csv', []]);
    expect(initParser).toHaveBeenCalledWith(schema);
    expect(stringArrs).toHaveBeenCalledWith('csv');
});
