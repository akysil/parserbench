import { find, zipWith } from 'lodash-es';

import { TrialReport } from '../trial';

import { compatibleResult, join } from './helpers';
import { TrialResult } from './models';

export function accumulate({ previous, trialReports }: { previous: TrialResult[]; trialReports: TrialReport[] }): TrialResult[] {
    return trialReports.map((report): TrialResult => {
        const schema = compatibleResult(report);
        const previousResult = find(previous, (result) => schema.safeParse(result).success);
        if (previousResult === undefined) return { ...report, count: 1 };
        const { count, entries } = previousResult;
        const { entries: currentEntries } = report;
        return { ...report, count: count + 1, entries: zipWith(entries, currentEntries, (previousEntry, current) => join({ count, current, previous: previousEntry })) };
    });
}
