import { batchParseTime } from './batchParseTime';

vi.mock('../../bundle', () => ({
    bundle: (task: unknown): Promise<unknown> => Promise.resolve({ bundled: task }),
}));

describe(batchParseTime, () => {
    it('bundles its page entry with the CSV', async () => {
        expect(await batchParseTime({ csv: 'a\r\n', expectedRows: [['a']], fixtureSha: 'fixture' })).toEqual({
            bundled: {
                args: { csv: 'a\r\n' },
                entry: expect.stringMatching(/batchParseTime\/run\.ts$/) as unknown,
                taskName: 'batchParseTime',
            },
        });
    });
});
