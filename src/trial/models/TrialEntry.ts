import { TrialOutcome } from './TrialOutcome';

export type TrialEntry = TrialOutcome & { packageName: string; version: string };
