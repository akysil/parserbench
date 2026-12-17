import { existsSync, readFileSync, writeFileSync } from 'node:fs';

import { accumulate } from '../accumulate';
import { TrialReport } from '../trial';
import { VerifyReport } from '../verify';

import { CONSTANTS } from './CONSTANTS';
import { Results } from './models';

const { RESULTS_URL } = CONSTANTS;

export function record({ trialReports, verifyReports }: { trialReports: TrialReport[]; verifyReports: VerifyReport[] }): void {
    const { trialResults: previous } = Results.parse(existsSync(RESULTS_URL) ? JSON.parse(readFileSync(RESULTS_URL, 'utf8')) : {});
    writeFileSync(RESULTS_URL, `${JSON.stringify({ trialResults: accumulate({ previous, trialReports }), verifyReports } satisfies Results, null, 4)}\n`);
}
