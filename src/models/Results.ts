import { z } from 'zod';

import { schema } from '../schema';

export type Results = z.infer<typeof schema.Results>;
