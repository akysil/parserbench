import { existsSync, readFileSync, writeFileSync } from 'node:fs';

import { accumulate } from './accumulate';
import { resultsSchema } from './resultsSchema';
import { TrialReport } from './trial';
import { VerifyReport } from './verify';

const RESULTS = new URL('../results.json', import.meta.url);

export function record({ trialReports, verifyReports }: { trialReports: TrialReport[]; verifyReports: VerifyReport[] }): void {
    const { trialResults: previous } = resultsSchema.parse(existsSync(RESULTS) ? JSON.parse(readFileSync(RESULTS, 'utf8')) : undefined);
    writeFileSync(RESULTS, `${JSON.stringify({ trialResults: accumulate({ previous, trialReports }), verifyReports }, null, 4)}\n`);
}
