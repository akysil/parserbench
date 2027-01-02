import { defineCorrectness } from './defineCorrectness';

describe(defineCorrectness, () => {
    it('returns its page entry with the CSV and expected rows', () => {
        expect(defineCorrectness({ csv: 'a\r\n', expectedRows: [['a']], fixtureSha: 'fixture', rowCount: 0 })).toEqual({
            args: { csv: 'a\r\n', expectedRows: [['a']] },
            entry: expect.stringMatching(/defineCorrectness\/run\.ts$/) as unknown,
            taskName: 'correctness',
        });
    });
});
