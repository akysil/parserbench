import { mean, sumBy } from 'lodash-es';

import { Failure, ResultEntry, TrialEntry } from '../../models';

import { join } from './join';

let pkg: Pick<TrialEntry, 'packageName' | 'version'>;
let error: Extract<TrialEntry, Failure>;
let result: ResultEntry;
let average: number;
let variance: number;

describe(join, () => {
    beforeEach(() => {
        pkg = { packageName: 'a', version: '1.0.0' };
        error = { ...pkg, error: 'crash' };
    });

    describe.for([
        [15, 30, 10, 19],
        [30, 30, 30],
    ])('medians %j', (medians) => {
        beforeEach(() => {
            result = { ...pkg, m2: 0, mean: medians[0] };
            average = mean(medians);
            variance = sumBy(medians, (median) => (median - average) ** 2) / (medians.length - 1);
        });

        it('matches the mean and sample variance', () => {
            medians.slice(1).forEach((value, index) => {
                result = join({ count: index + 1 })(result, { ...pkg, value });
            });
            assert('mean' in result);
            expect(result.mean).toBeCloseTo(average, 10);
            expect(result.m2 / (medians.length - 1)).toBeCloseTo(variance, 10);
        });
    });

    it('keeps the first error', () => {
        expect(join({ count: 2 })(error, { ...pkg, value: 30 })).toBe(error);
        expect(join({ count: 2 })({ ...pkg, m2: 0, mean: 30 }, error)).toBe(error);
    });
});
