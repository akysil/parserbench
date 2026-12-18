import { find, zipWith } from 'lodash-es';

import { TrialReport } from '../../trial';
import { TrialResult } from '../models';

import { join } from './join';

export function accumulate({ previous, trialReports }: { previous: TrialResult[]; trialReports: TrialReport[] }): TrialResult[] {
    return trialReports.map((current) => {
        const { entries, key } = current;
        const previousResult = find(previous, { key });
        if (!previousResult) return { ...current, count: 1 };
        const { count, entries: previousEntries } = previousResult;
        return {
            ...current,
            count: count + 1,
            entries: zipWith(previousEntries, entries, (previousEntry, entry) => join({ count, current: entry, previous: previousEntry })),
        };
    });
}
