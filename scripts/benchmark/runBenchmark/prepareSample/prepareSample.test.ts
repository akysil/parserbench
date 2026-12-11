const connectorUrl = '../../../../src/configs/papaparse/connector.ts';
const csvUrl = '/fixture.csv';
const rowsUrl = '/rows.json';

beforeEach(async () => {
    vi.resetModules();
    vi.stubGlobal('window', {});
    vi.stubGlobal('gc', vi.fn());
    await import('./prepareSample');
});

afterEach(() => {
    vi.unstubAllGlobals();
});

it('loads the connector and fixture and prepares a sample', async () => {
    vi.stubGlobal('crossOriginIsolated', true);
    const fetch = vi
        .fn()
        .mockResolvedValueOnce(new Response('a,b\r\nc,d'))
        .mockResolvedValueOnce(
            Response.json([
                ['a', 'b'],
                ['c', 'd'],
            ]),
        );
    vi.stubGlobal('fetch', fetch);
    const { prepareSample } = window;
    const sample = await prepareSample(connectorUrl, csvUrl, rowsUrl);
    vi.spyOn(performance, 'now').mockReturnValueOnce(20).mockReturnValueOnce(22);
    expect(sample()).toEqual({ batchParseTime: 2 });
    expect(fetch).toHaveBeenNthCalledWith(1, csvUrl);
    expect(fetch).toHaveBeenNthCalledWith(2, rowsUrl);
});

it.each([
    ['the page is not isolated', false, 200, 200],
    ['the CSV is unavailable', true, 404, 200],
    ['the expected rows are unavailable', true, 200, 404],
])('rejects setup when %s', async (_, isolated, csvStatus, rowsStatus) => {
    vi.stubGlobal('crossOriginIsolated', isolated);
    vi.stubGlobal(
        'fetch',
        vi
            .fn()
            .mockResolvedValueOnce(new Response(null, { status: csvStatus }))
            .mockResolvedValueOnce(new Response(null, { status: rowsStatus })),
    );
    const { prepareSample } = window;
    await expect(prepareSample(connectorUrl, csvUrl, rowsUrl)).rejects.toThrow('Benchmark page setup failed');
});
