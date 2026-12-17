import { z } from 'zod';

import { PackageKeys } from '../../models';

import { TrialOutcome } from './TrialOutcome';

export const TrialEntry = z.intersection(TrialOutcome, PackageKeys);

export type TrialEntry = z.infer<typeof TrialEntry>;
