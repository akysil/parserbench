import { existsSync, readFileSync, writeFileSync } from 'node:fs';

import { z } from 'zod';

import { aggregate } from './aggregate';
import { TrialReport } from './trial';
import { VerifyReport } from './verify';

const RESULTS = new URL('../results.json', import.meta.url);
const previousSchema = z.object({ trialResults: z.unknown() }).catch({ trialResults: undefined });

export function record({ trialReports, verifyReports }: { trialReports: TrialReport[]; verifyReports: VerifyReport[] }): void {
    const { trialResults: previous } = previousSchema.parse(existsSync(RESULTS) ? JSON.parse(readFileSync(RESULTS, 'utf8')) : undefined);
    writeFileSync(RESULTS, `${JSON.stringify({ trialResults: aggregate({ previous, trialReports }), verifyReports }, null, 4)}\n`);
}
