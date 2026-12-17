import { existsSync, readFileSync, writeFileSync } from 'node:fs';

import { accumulate } from '../accumulate';
import { schema } from '../schema';
import { TrialReport } from '../trial';
import { VerifyReport } from '../verify';

import { CONSTANTS } from './CONSTANTS';

const { RESULTS_URL } = CONSTANTS;

export function record({ trialReports, verifyReports }: { trialReports: TrialReport[]; verifyReports: VerifyReport[] }): void {
    const { trialResults: previous } = schema.Results.parse(existsSync(RESULTS_URL) ? JSON.parse(readFileSync(RESULTS_URL, 'utf8')) : {});
    writeFileSync(RESULTS_URL, `${JSON.stringify({ trialResults: accumulate({ previous, trialReports }), verifyReports }, null, 4)}\n`);
}
