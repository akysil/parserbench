import { z } from 'zod';

import { schema } from '../../schema';

export type VerifyReport = z.infer<typeof schema.VerifyReport>;
