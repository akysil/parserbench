import { z } from 'zod';

import { TrialReport } from '../../trial';

export const TrialResult = TrialReport.extend({ count: z.int().positive() });

export type TrialResult = z.infer<typeof TrialResult>;
