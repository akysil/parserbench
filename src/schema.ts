import { z } from 'zod';

const Failure = z.union([z.object({ detail: z.string(), error: z.literal('throws') }), z.object({ error: z.enum(['crash', 'timeout']) })]);
const Key = z.object({ codeSha: z.string(), fixtureSha: z.string(), runnerName: z.string(), taskName: z.string() });
const Version = z.object({ version: z.string() });

const TrialOutcome = z.union([Failure, z.object({ value: z.number() })]);
const TrialEntry = z.intersection(TrialOutcome, Version);
const TrialReport = z.object({ entries: z.record(z.string(), TrialEntry), key: Key });
const TrialResult = TrialReport.extend({ count: z.int().positive() });

const VerifyOutcome = z.union([Failure, z.object({ error: z.literal('mismatch'), row: z.int() }), z.object({ passed: z.literal(true) })]);
const VerifyEntry = z.intersection(VerifyOutcome, Version);
const VerifyReport = z.object({ entries: z.record(z.string(), VerifyEntry), key: Key });

const Results = z.object({ trialResults: z.array(TrialResult), verifyReports: z.array(VerifyReport) }).catch({ trialResults: [], verifyReports: [] });

export const schema = { Failure, Results, TrialEntry, TrialOutcome, TrialReport, TrialResult, VerifyEntry, VerifyOutcome, VerifyReport };
