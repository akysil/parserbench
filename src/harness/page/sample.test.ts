import { checkRows } from './checkRows';
import { sample } from './sample';

vi.mock('./checkRows');

const csv = 'a,b\r\nc,d\r\n';
const rows = [
    ['a', 'b'],
    ['c', 'd'],
];

it('times only the connector call', () => {
    vi.spyOn(performance, 'now').mockReturnValueOnce(10).mockReturnValueOnce(13).mockReturnValue(99);
    expect(sample(() => rows, csv, rows)).toEqual({ batchParseTime: 3 });
});

it("reports checkRows' error", () => {
    vi.mocked(checkRows).mockReturnValue({ error: 'wrong' });
    expect(sample(() => rows, csv, rows)).toEqual({ error: 'wrong' });
    expect(checkRows).toHaveBeenCalledWith(rows, rows);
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
