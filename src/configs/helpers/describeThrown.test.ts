import { describeThrown } from './describeThrown';

describe(describeThrown, () => {
    it.each([
        ['an error', new Error('bad CSV')],
        ['a non-error', 'bad CSV'],
    ])('labels %s', (_, thrown) => {
        expect(describeThrown({ thrown })).toBe('throws: bad CSV');
    });
});
