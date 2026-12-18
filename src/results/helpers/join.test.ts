import { mean, sumBy } from 'lodash-es';

import { Failure, ResultEntry, TrialEntry } from '../../models';

import { join } from './join';

let pkg: Pick<TrialEntry, 'packageName' | 'version'>;
let error: Extract<TrialEntry, Failure>;

describe(join, () => {
    beforeEach(() => {
        pkg = { packageName: 'a', version: '1.0.0' };
        error = { ...pkg, error: 'crash' };
    });

    it.for([
        [15, 30, 10, 19],
        [30, 30, 30],
    ])('matches the mean and sample variance of %j', (medians) => {
        const [first, ...rest] = medians;
        let result: ResultEntry = { ...pkg, m2: 0, mean: first };
        for (const [index, median] of rest.entries()) {
            result = join({ count: index + 1 })(result, { ...pkg, value: median });
        }
        assert('mean' in result);
        const average = mean(medians);
        const variance = sumBy(medians, (median) => (median - average) ** 2) / (medians.length - 1);
        expect(result.mean).toBeCloseTo(average, 10);
        expect(result.m2 / (medians.length - 1)).toBeCloseTo(variance, 10);
    });

    it('keeps the first error', () => {
        expect(join({ count: 2 })(error, { ...pkg, value: 30 })).toBe(error);
        expect(join({ count: 2 })({ ...pkg, m2: 0, mean: 30 }, error)).toBe(error);
    });
});
