import { existsSync, readFileSync, writeFileSync } from 'node:fs';

import { z } from 'zod';

import { accumulate } from './accumulate';
import { TrialReport } from './trial';
import { VerifyReport } from './verify';

const RESULTS = new URL('../results.json', import.meta.url);
const previousSchema = z.object({ trialResults: z.array(z.unknown()) }).catch({ trialResults: [] });

export function record({ trialReports, verifyReports }: { trialReports: TrialReport[]; verifyReports: VerifyReport[] }): void {
    const { trialResults: previous } = previousSchema.parse(existsSync(RESULTS) ? JSON.parse(readFileSync(RESULTS, 'utf8')) : undefined);
    writeFileSync(RESULTS, `${JSON.stringify({ trialResults: accumulate({ previous, trialReports }), verifyReports }, null, 4)}\n`);
}
