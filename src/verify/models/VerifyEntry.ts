import { z } from 'zod';

import { PackageKeys } from '../../models';

import { VerifyOutcome } from './VerifyOutcome';

export const VerifyEntry = z.intersection(VerifyOutcome, PackageKeys);

export type VerifyEntry = z.infer<typeof VerifyEntry>;
