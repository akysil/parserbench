import { readFileSync, writeFileSync } from 'node:fs';

import { attempt } from 'lodash-es';

import { TrialReport, VerifyReport } from '../models';
import { schema } from '../schema';

import { CONSTANTS } from './CONSTANTS';
import { accumulate } from './helpers';

const { RESULTS_URL } = CONSTANTS;

export function results({ trialReports, verifyReports }: { trialReports: TrialReport[]; verifyReports: VerifyReport[] }): void {
    const { trialResults: previous } = schema.Results.parse(attempt((): unknown => JSON.parse(readFileSync(RESULTS_URL, 'utf8'))));
    writeFileSync(RESULTS_URL, `${JSON.stringify({ trialResults: accumulate({ previous, trialReports }), verifyReports }, null, 4)}\n`);
}
