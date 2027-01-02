import { hash } from './hash';

describe(hash, () => {
    it('returns the first 12 hex digits of SHA-256', () => {
        expect(hash({ value: 'abc' })).toBe('ba7816bf8f01');
    });
});
