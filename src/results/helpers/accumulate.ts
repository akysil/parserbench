import { stderr } from 'node:process';

import { find, findKey, get, mapValues } from 'lodash-es';

import { TrialReport } from '../../trial';
import { LABELS } from '../LABELS';
import { TrialResult } from '../models';

import { join } from './join';

const { CHANGED } = LABELS;

export function accumulate({ previous, trialReports }: { previous: TrialResult[]; trialReports: TrialReport[] }): TrialResult[] {
    return trialReports.map((current) => {
        const { basis, entries, identity } = current;
        const previousResult = find(previous, { identity });
        const changed = previousResult && findKey(basis, (value, key) => value !== get(previousResult.basis, key));
        if (changed) stderr.write(`${identity.taskName} ${identity.runnerName}: ${changed} ${CHANGED}\n`);
        if (!previousResult || changed) return { ...current, count: 1 };
        const { count, entries: previousEntries } = previousResult;
        return { ...current, count: count + 1, entries: mapValues(entries, (entry, packageName) => join({ count, current: entry, previous: previousEntries[packageName] })) };
    });
}
