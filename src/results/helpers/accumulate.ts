import { find, zipWith } from 'lodash-es';

import { TrialReport, TrialResult } from '../../models';

import { join } from './join';

export function accumulate({ previous, trialReports }: { previous: TrialResult[]; trialReports: TrialReport[] }): TrialResult[] {
    return trialReports.map(({ entries, key }) => {
        const previousResult = find(previous, { key });
        if (!previousResult) return { count: 1, entries: entries.map((entry) => ('error' in entry ? entry : { ...entry, m2: 0 })), key };
        const { count, entries: previousEntries } = previousResult;
        return { count: count + 1, entries: zipWith(previousEntries, entries, join({ count })), key };
    });
}
