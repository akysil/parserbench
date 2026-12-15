import { TrialEntry } from '../../trial';

export function join({ count, current, previous }: { count: number; current: TrialEntry; previous: TrialEntry }): TrialEntry {
    if ('error' in previous) return previous;
    if ('error' in current) return current;
    const { value } = previous;
    return { ...previous, value: value + (current.value - value) / (count + 1) };
}
