import { CONSTANTS } from './CONSTANTS';
import { fixture } from './fixture';

const { ROW_COUNT } = CONSTANTS;

describe(`${fixture.name}`, () => {
    it('includes the default number of data rows plus a header', () => {
        const { expectedRows } = fixture();
        expect(expectedRows).toHaveLength(ROW_COUNT + 1);
    });

    it('includes the requested number of data rows plus a header', () => {
        const { expectedRows } = fixture(6);
        expect(expectedRows).toHaveLength(7);
    });
});
