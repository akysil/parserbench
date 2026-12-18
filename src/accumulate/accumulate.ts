import { stderr } from 'node:process';

import { fromPairs, zipWith } from 'lodash-es';

import { TrialReport } from '../trial';

import { changedKey, join } from './helpers';
import { LABELS } from './LABELS';
import { TrialResult } from './models';

const { CHANGED } = LABELS;

export function accumulate({ previous, trialReports }: { previous: Record<string, TrialResult>; trialReports: TrialReport[] }): Record<string, TrialResult> {
    return fromPairs(
        trialReports.map((current) => {
            const { entries: currentEntries, runnerName, taskName } = current;
            const identity = `${taskName} ${runnerName}`;
            const { [identity]: previousResult } = previous;
            if (!previousResult) return [identity, { ...current, count: 1 }];
            const key = changedKey({ current, previous: previousResult });
            if (key) {
                stderr.write(`${identity}: ${key} ${CHANGED}\n`);
                return [identity, { ...current, count: 1 }];
            }
            const { count, entries } = previousResult;
            return [
                identity,
                {
                    ...current,
                    count: count + 1,
                    entries: zipWith(entries, currentEntries, (previousEntry, entry) => join({ count, current: entry, previous: previousEntry })),
                },
            ];
        }),
    );
}
