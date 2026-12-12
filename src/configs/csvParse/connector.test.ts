import { parse } from 'csv-parse/browser/esm/sync';

import { connector } from './connector';

vi.mock('csv-parse/browser/esm/sync');

it("returns parse's rows", () => {
    const rows = [['a']];
    vi.mocked(parse).mockReturnValue(rows);
    expect(connector('csv')).toBe(rows);
    expect(parse).toHaveBeenCalledWith('csv');
});
