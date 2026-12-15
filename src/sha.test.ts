import { sha } from './sha';

describe(sha, () => {
    it('returns the first 12 hex digits of SHA-256', () => {
        expect(sha({ value: 'abc' })).toBe('ba7816bf8f01');
    });
});
