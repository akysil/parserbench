import { z } from 'zod';

import { schema } from '../schema';

export type ReportKeys = z.infer<typeof schema.ReportKeys>;
