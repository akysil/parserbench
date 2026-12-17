import { zipWith } from 'lodash-es';

import { TrialReport } from '../trial';

import { join, resultSchema } from './helpers';
import { TrialResult } from './models';

export function accumulate({ previous, trialReports }: { previous: unknown[]; trialReports: TrialReport[] }): TrialResult[] {
    return trialReports.map((report): TrialResult => {
        const schema = resultSchema(report);
        const { data } = previous.map((result) => schema.safeParse(result)).find(({ success }) => success) ?? {};
        if (data === undefined) return { ...report, count: 1 };
        const { count, entries } = data;
        return { ...report, count: count + 1, entries: zipWith(entries, report.entries, (previousEntry, current) => join({ count, current, previous: previousEntry })) };
    });
}
