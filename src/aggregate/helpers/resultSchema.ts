import { z } from 'zod';

import { Result, Run } from '../models';

const batchParseTime = z.number();
const count = z.int().positive();
const error = z.string();

/** The schema of a result that `run` can join ([ADR 0004](../../../docs/decisions/0004-key-results-with-zod-literals.md)). */
export function resultSchema({ codeSha, entries, envSha, fixtureSha }: Run): z.ZodType<Result> {
    const [first, ...rest] = entries.map(({ name, version }) => {
        const key = { name: z.literal(name), version: z.literal(version) };
        return z.union([z.strictObject({ batchParseTime, ...key }), z.strictObject({ error, ...key })]);
    });
    return z.strictObject({
        codeSha: z.literal(codeSha),
        count,
        entries: z.tuple([first, ...rest]),
        envSha: z.literal(envSha),
        fixtureSha: z.literal(fixtureSha),
    });
}
