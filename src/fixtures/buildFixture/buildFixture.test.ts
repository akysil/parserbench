import { CONSTANTS } from './CONSTANTS';
import { buildFixture } from './index';

const { ROW_COUNT } = CONSTANTS;

describe('buildFixture', () => {
    it('includes the default number of data rows plus a header', () => {
        const { expectedRows } = buildFixture();
        expect(expectedRows).toHaveLength(ROW_COUNT + 1);
    });

    it('includes the requested number of data rows plus a header', () => {
        const { expectedRows } = buildFixture(6);
        expect(expectedRows).toHaveLength(7);
    });
});
