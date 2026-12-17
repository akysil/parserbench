import { z } from 'zod';

import { schema } from '../../schema';

export type TrialReport = z.infer<typeof schema.TrialReport>;
