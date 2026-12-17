import { z } from 'zod';

import { schema } from '../../schema';

export type TrialEntry = z.infer<typeof schema.TrialEntry>;
