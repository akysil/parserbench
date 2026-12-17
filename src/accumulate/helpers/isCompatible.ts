import { mapValues } from 'lodash-es';
import { z } from 'zod';

import { schema } from '../../schema';
import { TrialReport } from '../../trial';
import { TrialResult } from '../models';

export function isCompatible({ report, result: { entries, ...keys } }: { report: TrialReport; result: TrialResult }): boolean {
    const [first, ...rest] = entries.map(({ packageName }) => z.object({ packageName: z.literal(packageName) }));
    const literals = z.object({ ...mapValues(schema.ReportKeys.parse(keys), (value) => z.literal(value)), entries: z.tuple([first, ...rest]) });
    return literals.safeParse(report).success;
}
