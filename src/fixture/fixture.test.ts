import { constant } from 'lodash-es';

import { CONFIG } from './CONFIG';
import { fixture } from './fixture';

vi.mock('./helpers', () => ({
    encodeRow: constant(''),
}));

const { ROW_COUNT } = CONFIG;

describe(fixture, () => {
    it('includes the default number of data rows plus a header', () => {
        const { expectedRows } = fixture();
        expect(expectedRows).toHaveLength(ROW_COUNT + 1);
    });

    it('includes the requested number of data rows plus a header', () => {
        const { expectedRows } = fixture({ count: 6 });
        expect(expectedRows).toHaveLength(7);
    });
});
