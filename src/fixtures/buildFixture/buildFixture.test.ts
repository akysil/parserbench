import { CONSTANTS } from './CONSTANTS';
import { buildFixture } from './index';

const { rowCount } = CONSTANTS;

describe('buildFixture', () => {
    it('uses the default data row count', () => {
        const { expectedRows } = buildFixture();

        expect(expectedRows.slice(1)).toHaveLength(rowCount);
    });

    it('uses the requested data row count', () => {
        const { expectedRows } = buildFixture(6);

        expect(expectedRows.slice(1)).toHaveLength(6);
    });
});
