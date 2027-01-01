import { z } from 'zod';

const Failure = z.union([z.object({ detail: z.string(), error: z.literal('throws') }), z.object({ error: z.enum(['crash', 'timeout']) })]);
const Key = z.object({ codeSha: z.string(), fixtureSha: z.string(), runnerName: z.string(), taskName: z.string() });
const Package = z.object({ options: z.record(z.string(), z.string()).optional(), packageName: z.string(), version: z.string() });

const TrialOutcome = z.union([Failure, z.object({ value: z.number() })]);
const TrialEntry = z.intersection(TrialOutcome, Package);
const TrialReport = z.object({ entries: z.array(TrialEntry), key: Key });
const ResultEntry = z.intersection(z.union([Failure, z.object({ m2: z.number().nonnegative(), mean: z.number() })]), Package);
const TrialResult = TrialReport.extend({ count: z.int().positive(), entries: z.array(ResultEntry) });

const VerifyOutcome = z.union([Failure, z.object({ error: z.literal('mismatch'), row: z.int() }), z.object({ passed: z.literal(true) })]);
const VerifyEntry = z.intersection(VerifyOutcome, Package);
const VerifyReport = z.object({ entries: z.array(VerifyEntry), key: Key });

const Results = z.object({ trialResults: z.array(TrialResult), verifyReports: z.array(VerifyReport) });

export const schema = { Failure, ResultEntry, Results, TrialEntry, TrialOutcome, TrialReport, TrialResult, VerifyEntry, VerifyOutcome, VerifyReport };
