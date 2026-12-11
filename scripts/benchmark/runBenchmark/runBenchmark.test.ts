import { EventEmitter } from 'node:events';

import type { Route } from 'playwright';

import { configs } from '../../../src/configs';

import { runBenchmark } from './runBenchmark';
import type { Sample } from './sample';

const { launch } = vi.hoisted(() => ({ launch: vi.fn() }));

vi.mock('playwright', () => ({ chromium: { launch } }));
vi.mock('./CONSTANTS', async (importOriginal) => {
    const { CONSTANTS } = await importOriginal<typeof import('./CONSTANTS')>();
    return { CONSTANTS: { ...CONSTANTS, SAMPLE_TIMEOUT_MS: 10, SETUP_TIMEOUT_MS: 20 } };
});

const [{ name: first, version: firstVersion }] = configs;

// eslint-disable-next-line @typescript-eslint/explicit-function-return-type -- Keep the mock signatures inferred.
function stubBrowser() {
    const events = new EventEmitter();
    const abort = vi.fn();
    const fulfill = vi.fn();
    const evaluate = vi.fn<() => Promise<Sample>>().mockResolvedValue({ batchParseTime: 1 });
    const prepareSample = vi.fn<(connectorUrl: string, csvUrl: string, expectedRowsUrl: string) => () => Sample>();
    vi.stubGlobal('window', { prepareSample });
    const page = {
        close: vi.fn(() => {
            events.removeAllListeners();
            return Promise.resolve();
        }),
        evaluateHandle: vi.fn(
            (
                prepare: (paths: { connectorUrl: string; csvUrl: string; expectedRowsUrl: string }) => unknown,
                paths: {
                    connectorUrl: string;
                    csvUrl: string;
                    expectedRowsUrl: string;
                },
            ) => {
                prepare(paths);
                return Promise.resolve({ evaluate: (run: (sample: () => Promise<Sample>) => Promise<Sample>): Promise<Sample> => run(evaluate) });
            },
        ),
        goto: vi.fn(() => Promise.resolve()),
        once: events.once.bind(events),
        route: vi.fn(async (_: string, handler: (route: Route) => Promise<void>) => {
            for (const url of ['https://parserbench.test/', 'https://elsewhere.test/']) {
                await handler({ abort, fulfill, request: (): { url: () => string } => ({ url: () => url }) } as unknown as Route);
            }
        }),
    };
    const browser = {
        close: vi.fn(() => Promise.resolve()),
        isConnected: vi.fn(() => true),
        newPage: vi.fn(() => Promise.resolve(page)),
        version: (): string => '100.0.0.0',
    };
    launch.mockResolvedValue(browser);
    return { abort, browser, evaluate, events, fulfill, page, prepareSample };
}

afterEach(() => {
    vi.unstubAllGlobals();
});

it('rotates packages and reports the median', async () => {
    const { abort, evaluate, fulfill, prepareSample } = stubBrowser();
    const firstTimes = [7, 1, 3, 2];
    const connectorUrls: string[] = [];
    prepareSample.mockImplementation((connectorUrl) => {
        connectorUrls.push(connectorUrl);
        return (): Sample => ({ batchParseTime: 1 });
    });
    evaluate.mockImplementation(() => Promise.resolve({ batchParseTime: connectorUrls.at(-1) === `/${first}.js` ? Number(firstTimes.shift()) : 1 }));
    const { entries } = await runBenchmark();
    expect(entries[0]).toEqual({ batchParseTime: 2.5, name: first, version: firstVersion });
    expect(connectorUrls.slice(configs.length, configs.length * 2)).toEqual([...configs.slice(1), configs[0]].map(({ name }) => `/${name}.js`));
    expect(fulfill).toHaveBeenCalledWith(expect.objectContaining({ contentType: 'text/html; charset=utf-8' }));
    expect(abort).toHaveBeenCalled();
});

it('skips a package after its first timeout and finishes the other packages', async () => {
    const { browser, evaluate, page, prepareSample } = stubBrowser();
    evaluate.mockImplementationOnce(() => new Promise(() => undefined));
    const { entries } = await runBenchmark();
    expect(entries[0]).toEqual({ error: 'timeout', name: first, version: firstVersion });
    expect(entries.slice(1)).toEqual(configs.slice(1).map(({ name, version }) => ({ batchParseTime: 1, name, version })));
    expect(prepareSample.mock.calls.filter(([url]) => url === `/${first}.js`)).toHaveLength(1);
    expect(page.close).toHaveBeenCalledTimes(browser.newPage.mock.calls.length);
});

it('records a renderer crash against the package and finishes the run', async () => {
    const { evaluate, events } = stubBrowser();
    evaluate.mockImplementationOnce(() => {
        events.emit('crash');
        return Promise.reject(new Error('Page crashed'));
    });
    const { entries } = await runBenchmark();
    expect(entries[0]).toEqual({ error: 'renderer crashed', name: first, version: firstVersion });
    expect(entries[1]).toHaveProperty('batchParseTime', 1);
});

it('propagates a browser disconnect', async () => {
    const { browser, evaluate, events } = stubBrowser();
    browser.isConnected.mockReturnValue(false);
    evaluate.mockImplementationOnce(() => {
        events.emit('crash');
        return Promise.reject(new Error('Browser closed'));
    });
    await expect(runBenchmark()).rejects.toThrow('Browser closed');
    expect(browser.close).toHaveBeenCalledOnce();
});

it('propagates evaluation errors without a renderer crash', async () => {
    const { evaluate } = stubBrowser();
    evaluate.mockRejectedValueOnce(new Error('Evaluation failed'));
    await expect(runBenchmark()).rejects.toThrow('Evaluation failed');
});

it('propagates a setup timeout', async () => {
    const { page } = stubBrowser();
    page.evaluateHandle.mockImplementationOnce(() => new Promise(() => undefined));
    await expect(runBenchmark()).rejects.toThrow('Benchmark page setup timed out');
    expect(page.close).toHaveBeenCalledOnce();
});

it('propagates a navigation failure', async () => {
    const { page } = stubBrowser();
    page.goto.mockRejectedValueOnce(new Error('Navigation failed'));
    await expect(runBenchmark()).rejects.toThrow('Navigation failed');
    expect(page.close).toHaveBeenCalledOnce();
});
