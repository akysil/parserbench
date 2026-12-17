import { z } from 'zod';

const entryKeys = { packageName: z.string(), version: z.string() };

export const resultsSchema = z
    .object({
        trialResults: z.array(
            z.strictObject({
                codeSha: z.string(),
                count: z.int().positive(),
                entries: z.array(
                    z.union([
                        z.strictObject({ ...entryKeys, value: z.number() }),
                        z.strictObject({ ...entryKeys, error: z.enum(['crash', 'timeout']) }),
                        z.strictObject({ ...entryKeys, detail: z.string(), error: z.literal('throws') }),
                    ]),
                ),
                fixtureSha: z.string(),
                runnerName: z.string(),
                taskName: z.string(),
            }),
        ),
    })
    .catch({ trialResults: [] });
