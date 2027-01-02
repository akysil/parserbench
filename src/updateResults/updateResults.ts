import { writeFileSync } from 'node:fs';

import { attempt, isError } from 'lodash-es';

import { TrialReport, VerifyReport } from '../models';

import { CONSTANTS } from './CONSTANTS';
import { accumulate } from './helpers';
import { readResults } from './readResults';

const { RESULTS_URL } = CONSTANTS;

export function updateResults({ trialReports, verifyReports }: { trialReports: TrialReport[]; verifyReports: VerifyReport[] }): void {
    const stored = attempt(readResults);
    const previous = isError(stored) ? [] : stored.trialResults;
    writeFileSync(RESULTS_URL, `${JSON.stringify({ trialResults: accumulate({ previous, trialReports }), verifyReports }, null, 4)}\n`);
}
