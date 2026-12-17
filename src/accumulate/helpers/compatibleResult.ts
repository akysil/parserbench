import { mapValues } from 'lodash-es';
import { z } from 'zod';

import { TrialReport } from '../../trial';
import { TrialResult } from '../models';

const count = z.int().positive();
const version = z.string();

export function compatibleResult({ entries, ...keys }: TrialReport): z.ZodType<TrialResult> {
    const [first, ...rest] = entries.map(({ packageName }) => {
        const key = { packageName: z.literal(packageName), version };
        return z.union([
            z.strictObject({ ...key, value: z.number() }),
            z.strictObject({ ...key, error: z.enum(['crash', 'timeout']) }),
            z.strictObject({ ...key, detail: z.string(), error: z.literal('throws') }),
        ]);
    });
    return z.strictObject({ ...mapValues(keys, (value) => z.literal(value)), count, entries: z.tuple([first, ...rest]) });
}
