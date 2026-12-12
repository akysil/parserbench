import { sample } from './sample';

vi.mock('./helpers', () => ({
    checkRows: (): undefined | { error: string } => checked,
}));

const csv = 'a,b\r\nc,d\r\n';
const rows = [
    ['a', 'b'],
    ['c', 'd'],
];
let checked: undefined | { error: string };

describe(sample, () => {
    beforeEach(() => {
        checked = undefined;
    });

    it('times only the connector call', () => {
        vi.spyOn(performance, 'now').mockReturnValueOnce(10).mockReturnValueOnce(13).mockReturnValue(99);
        expect(sample(() => rows, csv, rows)).toEqual({ batchParseTime: 3 });
    });

    it.each([
        ['an error', new Error('bad CSV')],
        ['a non-error', 'bad CSV'],
    ])('reports a thrown %s', (_, thrown) => {
        const connector = (): never => {
            // eslint-disable-next-line @typescript-eslint/only-throw-error -- Connectors may throw anything.
            throw thrown;
        };
        expect(sample(connector, csv, rows)).toEqual({ error: 'throws: bad CSV' });
    });

    describe('when the rows are wrong', () => {
        beforeEach(() => {
            checked = { error: 'wrong' };
        });

        it("reports checkRows' error", () => {
            expect(sample(() => rows, csv, rows)).toEqual(checked);
        });
    });
});
