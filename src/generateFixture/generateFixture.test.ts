import { constant } from 'lodash-es';

import { CONFIG } from './CONFIG';
import { generateFixture } from './generateFixture';

vi.mock('./helpers', () => ({
    encodeRow: constant(''),
}));

const { ROW_COUNT } = CONFIG;

describe(generateFixture, () => {
    it('includes the default number of data rows plus a header', () => {
        const { expectedRows, rowCount } = generateFixture();
        expect(rowCount).toBe(ROW_COUNT);
        expect(expectedRows).toHaveLength(rowCount + 1);
    });

    it('includes the requested number of data rows plus a header', () => {
        const { expectedRows, rowCount } = generateFixture({ count: 6 });
        expect(rowCount).toBe(6);
        expect(expectedRows).toHaveLength(rowCount + 1);
    });
});
