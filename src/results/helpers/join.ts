import { TrialEntry, TrialResult } from '../../models';

type ResultEntry = TrialResult['entries'][number];

export function join({ count }: { count: number }): (previous: ResultEntry, current: TrialEntry) => ResultEntry {
    return (previous, current) => {
        if ('error' in previous) return previous;
        if ('error' in current) return current;
        const { m2, mean: previousMean } = previous;
        const { value: median } = current;
        const delta = median - previousMean;
        const mean = previousMean + delta / (count + 1);
        return { ...previous, m2: m2 + delta * (median - mean), mean };
    };
}
