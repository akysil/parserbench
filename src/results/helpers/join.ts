import { TrialEntry } from '../../models';
export function join({ count }: { count: number }): (previous: TrialEntry, current: TrialEntry) => TrialEntry {
    return (previous, current) => {
        if ('error' in previous) return previous;
        if ('error' in current) return current;
        const { value } = previous;
        return { ...previous, value: value + (current.value - value) / (count + 1) };
    };
}
