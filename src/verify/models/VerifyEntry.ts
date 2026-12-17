import { z } from 'zod';

import { schema } from '../../schema';

export type VerifyEntry = z.infer<typeof schema.VerifyEntry>;
