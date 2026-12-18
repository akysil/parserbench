import { mapValues } from 'lodash-es';
import { z } from 'zod';

import { TrialReport } from '../../trial';

export function compatibleResult({ entries, ...keys }: TrialReport): z.ZodType {
    const [first, ...rest] = entries.map(({ packageName }) => z.object({ packageName: z.literal(packageName) }));
    return z.object({ ...mapValues(keys, (value) => z.literal(value)), entries: z.tuple([first, ...rest]) });
}
