import { z } from 'zod';

export const Failure = z.union([z.object({ detail: z.string(), error: z.literal('throws') }), z.object({ error: z.enum(['crash', 'timeout']) })]);

export type Failure = z.infer<typeof Failure>;
