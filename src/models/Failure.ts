import { z } from 'zod';

import { schema } from '../schema';

export type Failure = z.infer<typeof schema.Failure>;
