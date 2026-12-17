import { isEqual, map, mapValues } from 'lodash-es';
import { z } from 'zod';

import { resultsSchema } from '../../resultsSchema';
import { TrialReport } from '../../trial';
import { TrialResult } from '../models';

const {
    shape: {
        trialResults: { element: trialResultSchema },
    },
} = resultsSchema.unwrap();

export function compatibleResult({ entries, ...keys }: TrialReport): z.ZodType<TrialResult> {
    const packageNames = map(entries, 'packageName');
    return trialResultSchema
        .extend(mapValues(keys, (value) => z.literal(value)))
        .refine(({ entries: resultEntries }) => isEqual(map(resultEntries, 'packageName'), packageNames));
}
