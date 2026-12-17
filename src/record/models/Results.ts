import { z } from 'zod';

import { TrialResult } from '../../accumulate';
import { VerifyReport } from '../../verify';

export const Results = z.object({ trialResults: z.array(TrialResult), verifyReports: z.array(VerifyReport) }).catch({ trialResults: [], verifyReports: [] });

export type Results = z.infer<typeof Results>;
