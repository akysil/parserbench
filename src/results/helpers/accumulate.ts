import { stderr } from 'node:process';

import { find, findKey, isEqual, keys, mapValues } from 'lodash-es';

import { TrialReport } from '../../trial';
import { LABELS } from '../LABELS';
import { TrialResult } from '../models';

import { join } from './join';

const { CHANGED } = LABELS;

function inputs({ basis, entries }: TrialReport): Record<string, unknown> {
    return { ...basis, packageNames: keys(entries) };
}

export function accumulate({ previous, trialReports }: { previous: TrialResult[]; trialReports: TrialReport[] }): TrialResult[] {
    return trialReports.map((current) => {
        const { entries, identity } = current;
        const previousResult = find(previous, { identity });
        if (!previousResult) return { ...current, count: 1 };
        const currentInputs = inputs(current);
        const changed = findKey(inputs(previousResult), (value, key) => !isEqual(value, currentInputs[key]));
        if (changed) {
            const { runnerName, taskName } = identity;
            stderr.write(`${taskName} ${runnerName}: ${changed} ${CHANGED}\n`);
            return { ...current, count: 1 };
        }
        const { count, entries: previousEntries } = previousResult;
        return { ...current, count: count + 1, entries: mapValues(entries, (entry, packageName) => join({ count, current: entry, previous: previousEntries[packageName] })) };
    });
}
