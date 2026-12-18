import { find, zipWith } from 'lodash-es';

import { TrialReport, TrialResult } from '../../models';

import { join } from './join';

export function accumulate({ previous, trialReports }: { previous: TrialResult[]; trialReports: TrialReport[] }): TrialResult[] {
    return trialReports.map(({ entries, key }) => {
        const previousResult = find(previous, { key });
        if (!previousResult) {
            const initial = entries.map((entry) => {
                if ('error' in entry) return entry;
                const { value: mean, ...pkg } = entry;
                return { ...pkg, m2: 0, mean };
            });
            return { count: 1, entries: initial, key };
        }
        const { count, entries: previousEntries } = previousResult;
        return { count: count + 1, entries: zipWith(previousEntries, entries, join({ count })), key };
    });
}
