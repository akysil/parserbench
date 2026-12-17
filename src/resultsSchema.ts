import { z } from 'zod';

export const resultsSchema = z.object({ trialResults: z.array(z.unknown()) }).catch({ trialResults: [] });
