import { initParser } from 'udsv';

import { connector } from './connector';

vi.mock('udsv');

it("returns stringArrs' rows", () => {
    const rows = [['a']];
    vi.mocked(initParser).mockReturnValue({ stringArrs: () => rows } as never);
    expect(connector('csv')).toBe(rows);
});
