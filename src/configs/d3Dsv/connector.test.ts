import { csvParseRows } from 'd3-dsv';

import { connector } from './connector';

vi.mock('d3-dsv');

it("returns csvParseRows' rows", () => {
    const rows = [['a']];
    vi.mocked(csvParseRows).mockReturnValue(rows);
    expect(connector('csv')).toBe(rows);
    expect(csvParseRows).toHaveBeenCalledWith('csv');
});
