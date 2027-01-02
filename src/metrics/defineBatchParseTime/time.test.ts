import { time } from './time';

vi.mock('../../configs', () => ({
    describeThrown: ({ thrown }: { thrown: unknown }): string => `described ${String(thrown)}`,
}));

describe(time, () => {
    it('times until the connector resolves', async () => {
        let now = 10;
        vi.spyOn(performance, 'now').mockImplementation(() => now);
        async function connector(): Promise<string[][]> {
            await Promise.resolve();
            now = 13;
            return [];
        }
        expect(await time({ connector, csv: 'csv' })).toEqual({ value: 3 });
    });

    it('reports what the connector rejected with', async () => {
        expect(await time({ connector: () => Promise.reject(new Error('bad CSV')), csv: 'csv' })).toEqual({ detail: 'described Error: bad CSV', error: 'throws' });
    });
});
