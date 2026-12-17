import { find, zipWith } from 'lodash-es';

import { TrialReport } from '../trial';

import { isCompatible, join } from './helpers';
import { TrialResult } from './models';

export function accumulate({ previous, trialReports }: { previous: TrialResult[]; trialReports: TrialReport[] }): TrialResult[] {
    return trialReports.map((report): TrialResult => {
        const compatible = find(previous, (result) => isCompatible({ report, result }));
        if (compatible === undefined) return { ...report, count: 1 };
        const { count, entries } = compatible;
        return { ...report, count: count + 1, entries: zipWith(entries, report.entries, (previousEntry, current) => join({ count, current, previous: previousEntry })) };
    });
}
