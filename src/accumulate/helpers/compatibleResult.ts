import { isEqual, map, mapValues } from 'lodash-es';
import { z } from 'zod';

import { trialResultSchema } from '../../resultsSchema';
import { TrialReport } from '../../trial';
import { TrialResult } from '../models';

export function compatibleResult({ entries, ...keys }: TrialReport): z.ZodType<TrialResult> {
    const packageNames = map(entries, 'packageName');
    return trialResultSchema.extend(mapValues(keys, (value) => z.literal(value))).refine((result) => isEqual(map(result.entries, 'packageName'), packageNames));
}
