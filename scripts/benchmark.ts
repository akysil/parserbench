import { existsSync, readFileSync, writeFileSync } from 'node:fs';

import { z } from 'zod';

import { aggregate } from '../src/aggregate';
import { benchmark } from '../src/benchmark';

const results = new URL('../results.json', import.meta.url);
const previousSchema = z.object({ trialResults: z.unknown() }).catch({ trialResults: undefined });
const { trialResults: previous } = previousSchema.parse(existsSync(results) ? JSON.parse(readFileSync(results, 'utf8')) : undefined);
const { trialReports, verifyReports } = await benchmark();
writeFileSync(results, `${JSON.stringify({ trialResults: aggregate({ previous, trialReports }), verifyReports }, null, 4)}\n`);
