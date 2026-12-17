import { z } from 'zod';

import { Failure } from '../../models';

export const TrialOutcome = z.union([Failure, z.object({ value: z.number() })]);

export type TrialOutcome = z.infer<typeof TrialOutcome>;
