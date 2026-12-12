import { correctness } from './correctness';
import { verifications } from './verifications';

describe('verifications', () => {
    it('lists each verification', () => {
        expect(verifications).toEqual([correctness]);
    });
});
