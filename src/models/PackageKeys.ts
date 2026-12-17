import { z } from 'zod';

export const PackageKeys = z.object({ packageName: z.string(), version: z.string() });

export type PackageKeys = z.infer<typeof PackageKeys>;
