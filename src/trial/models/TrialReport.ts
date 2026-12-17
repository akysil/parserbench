import { z } from 'zod';

import { ReportKeys } from '../../models';

import { TrialEntry } from './TrialEntry';

export const TrialReport = ReportKeys.extend({ entries: z.array(TrialEntry) });

export type TrialReport = z.infer<typeof TrialReport>;
