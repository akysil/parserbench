import { z } from 'zod';

const Failure = z.union([z.object({ detail: z.string(), error: z.literal('throws') }), z.object({ error: z.enum(['crash', 'timeout']) })]);
const PackageKeys = z.object({ packageName: z.string(), version: z.string() });
const ReportKeys = z.object({ codeSha: z.string(), fixtureSha: z.string(), runnerName: z.string(), taskName: z.string() });

const TrialOutcome = z.union([Failure, z.object({ value: z.number() })]);
const TrialEntry = z.intersection(TrialOutcome, PackageKeys);
const TrialReport = ReportKeys.extend({ entries: z.array(TrialEntry) });
const TrialResult = TrialReport.extend({ count: z.int().positive() });

const VerifyOutcome = z.union([Failure, z.object({ error: z.literal('mismatch'), row: z.int() }), z.object({ passed: z.literal(true) })]);
const VerifyEntry = z.intersection(VerifyOutcome, PackageKeys);
const VerifyReport = ReportKeys.extend({ entries: z.array(VerifyEntry) });

const Results = z.object({ trialResults: z.record(z.string(), TrialResult), verifyReports: z.array(VerifyReport) }).catch({ trialResults: {}, verifyReports: [] });

export const schema = { Failure, ReportKeys, Results, TrialEntry, TrialOutcome, TrialReport, TrialResult, VerifyEntry, VerifyOutcome, VerifyReport };
