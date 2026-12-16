import { Failure } from '../../models';

export type VerifyOutcome = Failure | { error: 'mismatch'; row: number } | { passed: true };
