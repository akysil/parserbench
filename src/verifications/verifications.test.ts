import { defineCorrectness } from './defineCorrectness';
import { verifications } from './verifications';

describe('verifications', () => {
    it('lists each verification', () => {
        expect(verifications).toEqual([defineCorrectness]);
    });
});
