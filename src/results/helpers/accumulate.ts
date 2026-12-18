import { stderr } from 'node:process';

import { findKey, fromPairs, isEqual, keys, mapValues } from 'lodash-es';

import { TrialReport } from '../../trial';
import { LABELS } from '../LABELS';
import { TrialResult } from '../models';

import { join } from './join';

const { CHANGED } = LABELS;

function inputs({ basis, entries }: TrialReport): Record<string, unknown> {
    return { ...basis, packageNames: keys(entries) };
}

export function accumulate({ previous, trialReports }: { previous: Record<string, TrialResult>; trialReports: TrialReport[] }): Record<string, TrialResult> {
    return fromPairs(
        trialReports.map((current) => {
            const {
                entries,
                identity: { runnerName, taskName },
            } = current;
            const id = `${taskName} ${runnerName}`;
            const { [id]: previousResult } = previous;
            if (!previousResult) return [id, { ...current, count: 1 }];
            const currentInputs = inputs(current);
            const changed = findKey(inputs(previousResult), (value, key) => !isEqual(value, currentInputs[key]));
            if (changed) {
                stderr.write(`${id}: ${changed} ${CHANGED}\n`);
                return [id, { ...current, count: 1 }];
            }
            const { count, entries: previousEntries } = previousResult;
            return [
                id,
                { ...current, count: count + 1, entries: mapValues(entries, (entry, packageName) => join({ count, current: entry, previous: previousEntries[packageName] })) },
            ];
        }),
    );
}
