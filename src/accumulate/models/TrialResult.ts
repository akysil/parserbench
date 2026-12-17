import { z } from 'zod';

import { schema } from '../../schema';

export type TrialResult = z.infer<typeof schema.TrialResult>;
