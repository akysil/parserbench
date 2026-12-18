import { z } from 'zod';

import { schema } from '../schema';

export type ResultEntry = z.infer<typeof schema.ResultEntry>;
