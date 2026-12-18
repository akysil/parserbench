import { TrialEntry } from '../../models';

import { join } from './join';

const value = { packageName: 'a', value: 30, version: '1.0.0' };
const error: TrialEntry = { error: 'crash', packageName: 'a', version: '1.0.0' };

describe(join, () => {
    it('adds a value to the running mean', () => {
        expect(join({ count: 2 })({ ...value, value: 15 }, value)).toEqual({ ...value, value: 20 });
    });

    it('keeps the first error', () => {
        expect(join({ count: 2 })(error, value)).toBe(error);
        expect(join({ count: 2 })(value, error)).toBe(error);
    });
});
