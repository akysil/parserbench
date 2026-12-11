import { CONSTANTS } from './CONSTANTS';
import { buildFixture } from './index';

const { rowCount } = CONSTANTS;

describe('buildFixture', () => {
    it('includes the default number of data rows plus a header', () => {
        const { expectedRows } = buildFixture();

        expect(expectedRows).toHaveLength(rowCount + 1);
    });

    it('includes the requested number of data rows plus a header', () => {
        const { expectedRows } = buildFixture(6);

        expect(expectedRows).toHaveLength(7);
    });
});
