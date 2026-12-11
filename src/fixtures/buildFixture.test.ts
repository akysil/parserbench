import { buildFixture } from './buildFixture';

describe('buildFixture', () => {
    it('includes 100,000 data rows plus a header by default', () => {
        expect(buildFixture().expectedRows).toHaveLength(100_001);
    });

    it('includes the requested number of data rows plus a header', () => {
        expect(buildFixture(6).expectedRows).toHaveLength(7);
    });
});
