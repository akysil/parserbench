import { VerifyOutcome } from './VerifyOutcome';

export type VerifyEntry = VerifyOutcome & { packageName: string; version: string };
