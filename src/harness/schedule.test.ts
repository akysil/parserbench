import { Sample } from './page';
import { schedule } from './schedule';

describe(schedule, () => {
    it('rotates the starting package each round', async () => {
        const calls: string[] = [];
        const outcomes = await schedule(['a', 'b', 'c'], 2, (name) => {
            calls.push(name);
            return Promise.resolve({ batchParseTime: calls.length });
        });
        expect(calls).toEqual(['a', 'b', 'c', 'b', 'c', 'a']);
        expect(outcomes).toEqual([{ samples: [1, 6] }, { samples: [2, 4] }, { samples: [3, 5] }]);
    });

    it("keeps a package's first error and stops sampling it", async () => {
        const calls: string[] = [];
        const outcomes = await schedule(['a', 'b'], 3, (name): Promise<Sample> => {
            calls.push(name);
            return Promise.resolve(name === 'a' ? { error: 'timeout' } : { batchParseTime: 1 });
        });
        expect(calls).toEqual(['a', 'b', 'b', 'b']);
        expect(outcomes).toEqual([{ error: 'timeout' }, { samples: [1, 1, 1] }]);
    });
});
