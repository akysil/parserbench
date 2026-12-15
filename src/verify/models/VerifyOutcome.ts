import { Failure } from '../../trial';

export type VerifyOutcome = Failure | { passed: true };
