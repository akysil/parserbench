import { zipWith } from 'lodash-es';

import { join, resultSchema } from './helpers';
import { Result, Run } from './models';

/** Joins `run` to `previous` if `previous` parses with the schema `run` defines; else starts over. */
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
        entries: zipWith(previousEntries, entries, (previousEntry, entry) => join(previousEntry, entry, count)),
        envSha,
        fixtureSha,
    };
}
