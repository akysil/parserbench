import { mapValues } from 'lodash-es';
import { z } from 'zod';

import { schema } from '../../schema';
import { TrialReport } from '../../trial';

export function compatibleResult({ entries, ...keys }: TrialReport): z.ZodType {
    const [first, ...rest] = entries.map(({ packageName }) => z.object({ packageName: z.literal(packageName) }));
    return z.object({ ...mapValues(schema.ReportKeys.parse(keys), (value) => z.literal(value)), entries: z.tuple([first, ...rest]) });
}
