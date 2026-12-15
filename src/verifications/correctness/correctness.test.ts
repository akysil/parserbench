import { correctness } from './correctness';

vi.mock('../../bundle', () => ({
    bundle: (task: unknown): Promise<unknown> => Promise.resolve({ bundled: task }),
}));

describe(correctness, () => {
    it('bundles its page entry with the CSV and expected rows', async () => {
        expect(await correctness({ csv: 'a\r\n', expectedRows: [['a']], fixtureSha: 'fixture' })).toEqual({
            bundled: {
                args: { csv: 'a\r\n', expectedRows: [['a']] },
                entry: expect.stringMatching(/correctness\/run\.ts$/) as unknown,
                taskName: 'correctness',
            },
        });
    });
});
