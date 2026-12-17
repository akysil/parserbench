import { z } from 'zod';

import { Failure } from '../../models';

export const VerifyOutcome = z.union([Failure, z.object({ error: z.literal('mismatch'), row: z.int() }), z.object({ passed: z.literal(true) })]);

export type VerifyOutcome = z.infer<typeof VerifyOutcome>;
