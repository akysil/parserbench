import { z } from 'zod';

export const ReportKeys = z.object({ codeSha: z.string(), fixtureSha: z.string(), runnerName: z.string(), taskName: z.string() });

export type ReportKeys = z.infer<typeof ReportKeys>;
