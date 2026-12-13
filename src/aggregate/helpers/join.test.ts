import { join } from './join';

const time = { batchParseTime: 30, name: 'a', version: '1.0.0' };
const error = { error: 'crash', name: 'a', version: '1.0.0' };

describe(join, () => {
    it('adds a time to the running mean', () => {
        expect(join({ ...time, batchParseTime: 15 }, time, 2)).toEqual({ ...time, batchParseTime: 20 });
    });

    it('keeps the first error', () => {
        expect(join(error, time, 2)).toBe(error);
        expect(join(time, error, 2)).toBe(error);
    });
});
