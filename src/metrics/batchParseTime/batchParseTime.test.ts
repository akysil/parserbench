import { batchParseTime } from './batchParseTime';

describe(batchParseTime, () => {
    it('returns its page entry with the CSV', () => {
        expect(batchParseTime({ csv: 'a\r\n', expectedRows: [['a']], fixtureSha: 'fixture', rowCount: 0 })).toEqual({
            args: { csv: 'a\r\n' },
            entry: expect.stringMatching(/batchParseTime\/run\.ts$/) as unknown,
            taskName: 'batchParseTime',
        });
    });
});
