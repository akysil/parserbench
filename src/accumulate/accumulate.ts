import { zipWith } from 'lodash-es';
import { z } from 'zod';

import { TrialReport } from '../trial';

import { join, resultSchema } from './helpers';
import { TrialResult } from './models';

const previousSchema = z.array(z.unknown()).catch([]);

export function accumulate({ previous, trialReports }: { previous: unknown; trialReports: TrialReport[] }): TrialResult[] {
    const previousResults = previousSchema.parse(previous);
    return trialReports.map((report): TrialResult => {
        const schema = resultSchema(report);
        const { data } = previousResults.map((result) => schema.safeParse(result)).find(({ success }) => success) ?? {};
        if (data === undefined) return { ...report, count: 1 };
        const { count, entries } = data;
        return { ...report, count: count + 1, entries: zipWith(entries, report.entries, (previousEntry, current) => join({ count, current, previous: previousEntry })) };
    });
}
