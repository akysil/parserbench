import { defineBatchParseTime } from './defineBatchParseTime';

describe(defineBatchParseTime, () => {
    it('returns its page entry with the CSV', () => {
        expect(defineBatchParseTime({ csv: 'a\r\n', expectedRows: [['a']], fixtureSha: 'fixture', rowCount: 0 })).toEqual({
            args: { csv: 'a\r\n' },
            entry: expect.stringMatching(/defineBatchParseTime\/run\.ts$/) as unknown,
            taskName: 'batchParseTime',
        });
    });
});
