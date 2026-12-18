import { correctness } from './correctness';

describe(correctness, () => {
    it('returns its page entry with the CSV and expected rows', () => {
        expect(correctness({ csv: 'a\r\n', expectedRows: [['a']], fixtureSha: 'fixture', rowCount: 0 })).toEqual({
            args: { csv: 'a\r\n', expectedRows: [['a']] },
            entry: expect.stringMatching(/correctness\/run\.ts$/) as unknown,
            taskName: 'correctness',
        });
    });
});
