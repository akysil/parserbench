import { existsSync, readFileSync, writeFileSync } from 'node:fs';

import { accumulate } from './accumulate';
import { CONSTANTS } from './CONSTANTS';
import { resultsSchema } from './resultsSchema';
import { TrialReport } from './trial';
import { VerifyReport } from './verify';

const { RESULTS_URL } = CONSTANTS;

export function record({ trialReports, verifyReports }: { trialReports: TrialReport[]; verifyReports: VerifyReport[] }): void {
    const { trialResults: previous } = resultsSchema.parse(existsSync(RESULTS_URL) ? JSON.parse(readFileSync(RESULTS_URL, 'utf8')) : undefined);
    writeFileSync(RESULTS_URL, `${JSON.stringify({ trialResults: accumulate({ previous, trialReports }), verifyReports }, null, 4)}\n`);
}
