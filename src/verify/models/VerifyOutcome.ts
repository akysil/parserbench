import { z } from 'zod';

import { schema } from '../../schema';

export type VerifyOutcome = z.infer<typeof schema.VerifyOutcome>;
