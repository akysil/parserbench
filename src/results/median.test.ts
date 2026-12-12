import { median } from './median';

it('returns the middle value of an odd count', () => {
    expect(median([7, 1, 3])).toBe(3);
});

it('returns the mean of the middle values of an even count', () => {
    expect(median([7, 1, 3, 2])).toBe(2.5);
});
