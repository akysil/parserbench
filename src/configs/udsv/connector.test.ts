import { constant, noop } from 'lodash-es';

import { connector } from './connector';

vi.mock('udsv', () => ({
    inferSchema: noop,
    initParser: constant({ stringArrs: (): string[][] => rows }),
}));

let rows: string[][];

describe(`${connector.name}`, () => {
    beforeEach(() => {
        rows = [];
    });

    it('returns rows', () => {
        expect(connector('csv')).toBe(rows);
    });
});
