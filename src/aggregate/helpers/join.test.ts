import { TrialEntry } from '../../trial';

import { join } from './join';

const value = { packageName: 'a', value: 30, version: '1.0.0' };
const error: TrialEntry = { error: 'crash', packageName: 'a', version: '1.0.0' };

describe(join, () => {
    it('adds a value to the running mean', () => {
        expect(join({ count: 2, current: value, previous: { ...value, value: 15 } })).toEqual({ ...value, value: 20 });
    });

    it('keeps the first error', () => {
        expect(join({ count: 2, current: value, previous: error })).toBe(error);
        expect(join({ count: 2, current: error, previous: value })).toBe(error);
    });
});
