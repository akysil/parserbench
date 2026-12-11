export function median(values: readonly number[]): number {
    const sorted = [...values].sort((left, right) => left - right);
    const { length } = sorted;
    return (sorted[Math.floor((length - 1) / 2)] + sorted[Math.floor(length / 2)]) / 2;
}
