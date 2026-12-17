import { z } from 'zod';

import { ReportKeys } from '../../models';

import { VerifyEntry } from './VerifyEntry';

export const VerifyReport = ReportKeys.extend({ entries: z.array(VerifyEntry) });

export type VerifyReport = z.infer<typeof VerifyReport>;
