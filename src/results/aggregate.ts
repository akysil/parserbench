import { z } from 'zod';

import type { Entry, Run } from './Run';

export interface Result extends Run {
    count: number;
}

/**
 * Joins `run` to `previous` if `previous` parses with the schema `run` defines ([ADR 0004](../../../docs/decisions/0004-key-results-with-zod-literals.md)); else starts over.
 */
export function aggregate(previous: unknown, run: Run): Result {
    const { codeSha, entries, envSha, fixtureSha } = run;
    const parsed = resultSchema(run).safeParse(previous);
    if (!parsed.success) {
        return { codeSha, count: 1, entries, envSha, fixtureSha };
    }
    const {
        data: { count, entries: previousEntries },
    } = parsed;
    return {
        codeSha,
        count: count + 1,
        entries: previousEntries.map((entry, index) => join(entry, entries[index], count)),
        envSha,
        fixtureSha,
    };
}

function resultSchema({ codeSha, entries, envSha, fixtureSha }: Run): z.ZodType<Result> {
    const [first, ...rest] = entries.map(({ name, version }) => {
        const key = { name: z.literal(name), version: z.literal(version) };
        return z.union([z.strictObject({ batchParseTime: z.number(), ...key }), z.strictObject({ error: z.string(), ...key })]);
    });
    return z.strictObject({
        codeSha: z.literal(codeSha),
        count: z.int().positive(),
        entries: z.tuple([first, ...rest]),
        envSha: z.literal(envSha),
        fixtureSha: z.literal(fixtureSha),
    });
}

/** An error sticks ([ADR 0003](../../../docs/decisions/0003-validate-inside-timed-runs.md)); times keep a running mean of run medians ([ADR 0005](../../../docs/decisions/0005-report-running-mean-of-run-medians.md)). */
function join(previous: Entry, current: Entry, count: number): Entry {
    if ('error' in previous || 'error' in current) {
        return 'error' in previous ? previous : current;
    }
    const { batchParseTime } = previous;
    return { ...previous, batchParseTime: batchParseTime + (current.batchParseTime - batchParseTime) / (count + 1) };
}
