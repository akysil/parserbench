import { TrialEntry, TrialResult } from '../../models';

type ResultEntry = TrialResult['entries'][number];

export function join({ count }: { count: number }): (previous: ResultEntry, current: TrialEntry) => ResultEntry {
    return (previous, current) => {
        if ('error' in previous) return previous;
        if ('error' in current) return current;
        const { m2, value } = previous;
        const { value: median } = current;
        const delta = median - value;
        const mean = value + delta / (count + 1);
        return { ...previous, m2: m2 + delta * (median - mean), value: mean };
    };
}
