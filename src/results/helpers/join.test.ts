import { mean, sumBy } from 'lodash-es';

import { TrialEntry, TrialResult } from '../../models';

import { join } from './join';

const value = { packageName: 'a', value: 30, version: '1.0.0' };
const error: TrialEntry = { error: 'crash', packageName: 'a', version: '1.0.0' };

describe(join, () => {
    it.for([
        [15, 30, 10, 19],
        [30, 30, 30],
    ])('matches the mean and sample variance of %j', (medians) => {
        const [first, ...rest] = medians;
        let result: TrialResult['entries'][number] = { ...value, m2: 0, value: first };
        for (const [index, median] of rest.entries()) {
            result = join({ count: index + 1 })(result, { ...value, value: median });
        }
        assert('value' in result);
        const average = mean(medians);
        const variance = sumBy(medians, (median) => (median - average) ** 2) / (medians.length - 1);
        expect(result.value).toBeCloseTo(average, 10);
        expect(result.m2 / (medians.length - 1)).toBeCloseTo(variance, 10);
    });

    it('keeps the first error', () => {
        expect(join({ count: 2 })(error, value)).toBe(error);
        expect(join({ count: 2 })({ ...value, m2: 0 }, error)).toBe(error);
    });
});
