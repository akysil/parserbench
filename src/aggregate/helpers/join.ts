import { Entry } from '../models';

/** An error sticks ([ADR 0003](../../../docs/decisions/0003-validate-inside-timed-runs.md)); times keep a running mean of run medians ([ADR 0005](../../../docs/decisions/0005-report-running-mean-of-run-medians.md)). */
export function join(previous: Entry, current: Entry, count: number): Entry {
    if ('error' in previous || 'error' in current) {
        return 'error' in previous ? previous : current;
    }
    const { batchParseTime } = previous;
    return { ...previous, batchParseTime: batchParseTime + (current.batchParseTime - batchParseTime) / (count + 1) };
}
