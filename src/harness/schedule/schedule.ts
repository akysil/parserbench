import type { Sample } from '../sample';

export type Outcome = { error: string } | { samples: number[] };

/** Runs `rounds` rounds in rotating order; a package's first error ends its samples. */
export async function schedule(names: readonly string[], rounds: number, runSample: (name: string) => Promise<Sample>): Promise<Outcome[]> {
    const outcomes: Outcome[] = names.map(() => ({ samples: [] }));
    const { length } = names;
    for (let round = 0; round < rounds; round++) {
        for (let offset = 0; offset < length; offset++) {
            const index = (round + offset) % length;
            const outcome = outcomes[index];
            if ('samples' in outcome) {
                const result = await runSample(names[index]);
                if ('error' in result) {
                    outcomes[index] = result;
                } else {
                    outcome.samples.push(result.batchParseTime);
                }
            }
        }
    }
    return outcomes;
}
