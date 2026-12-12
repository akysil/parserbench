import { parse } from 'papaparse';

import { connector } from './connector';

vi.mock('papaparse', () => ({ parse: vi.fn() }));

it("returns parse's data", () => {
    const rows = [['a']];
    vi.mocked(parse).mockReturnValue({ data: rows } as never);
    expect(connector('csv')).toBe(rows);
    expect(parse).toHaveBeenCalledWith('csv');
});
