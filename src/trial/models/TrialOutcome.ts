import { z } from 'zod';

import { schema } from '../../schema';

export type TrialOutcome = z.infer<typeof schema.TrialOutcome>;
