import { isEqual } from 'lodash-es';
import { Browser, Page, Route } from 'playwright';

import { CONSTANTS } from './CONSTANTS';
import { run } from './run';

vi.mock('node:timers/promises', () => ({
    setTimeout: <T>(_ms: number, value: T, { signal }: { signal: AbortSignal }): Promise<T> => {
        signals.push(signal);
        return timedOut ? Promise.resolve(value) : new Promise<T>(() => undefined);
    },
}));

const { HEADERS, ORIGIN, PAGE_HTML, PAGE_PATH } = CONSTANTS;
let page: Page;
let closed: boolean;
let crash: () => void;
let entryRun: (args: Record<string, unknown>) => unknown;
let fulfilled: { body: string; headers: Record<string, string>; url: string }[];
let gcCalls: number;
let signals: AbortSignal[];
let timedOut: boolean;
let browser: Browser;

describe(run, () => {
    beforeEach(() => {
        closed = false;
        entryRun = (): unknown => ({ value: 1 });
        fulfilled = [];
        gcCalls = 0;
        signals = [];
        timedOut = false;
        vi.stubGlobal('crossOriginIsolated', true);
        vi.stubGlobal('entry', { run: (args: Record<string, unknown>): unknown => entryRun(args) });
        vi.stubGlobal('gc', () => (gcCalls += 1));
        crash = vi.fn();
        page = {
            close: (): Promise<void> => {
                closed = true;
                return Promise.resolve();
            },
            evaluate: <A>(pageFunction: (arg: A) => unknown, arg: A): Promise<unknown> => Promise.resolve().then(() => pageFunction(arg)),
            goto: (): Promise<null> => Promise.resolve(null),
            once: (_event: string, listener: () => void): void => {
                crash = listener;
            },
            route: (url: string, handler: (route: Route) => Promise<void>): Promise<void> =>
                handler({
                    fulfill: ({ body, headers }: { body: string; headers: Record<string, string> }): Promise<void> => {
                        fulfilled.push({ body, headers, url });
                        return Promise.resolve();
                    },
                } as Route),
        } as unknown as Page;
        browser = { newPage: (): Promise<Page> => Promise.resolve(page) } as unknown as Browser;
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("returns the entry's outcome for the args, after collecting garbage", async () => {
        entryRun = (args): unknown => (gcCalls === 1 && isEqual(args, { csv: 'csv', packageName: 'a' }) ? { value: 1 } : { error: 'wrong' });
        expect(await run({ args: { csv: 'csv', packageName: 'a' }, browser, script: 'script' })).toEqual({ value: 1 });
    });

    it('serves the page and the script cross-origin isolated', async () => {
        await run({ args: {}, browser, script: 'script' });
        expect(fulfilled).toEqual([
            { body: PAGE_HTML, headers: HEADERS, url: `${ORIGIN}/` },
            { body: 'script', headers: HEADERS, url: `${ORIGIN}${PAGE_PATH}` },
        ]);
    });

    it('rejects when the page is not cross-origin isolated', async () => {
        vi.stubGlobal('crossOriginIsolated', false);
        await expect(run({ args: {}, browser, script: 'script' })).rejects.toThrow('Page is not cross-origin isolated');
    });

    it('records a hang as a timeout', async () => {
        timedOut = true;
        entryRun = (): unknown => new Promise(() => undefined);
        expect(await run({ args: {}, browser, script: 'script' })).toEqual({ error: 'timeout' });
    });

    it('records a renderer crash as a crash', async () => {
        entryRun = (): unknown => {
            crash();
            throw new Error('Target crashed');
        };
        expect(await run({ args: {}, browser, script: 'script' })).toEqual({ error: 'crash' });
    });

    it('rejects any other failure, closing the page and its timer', async () => {
        entryRun = (): unknown => {
            throw new Error('broken metric');
        };
        await expect(run({ args: {}, browser, script: 'script' })).rejects.toThrow('broken metric');
        expect([closed, signals.map(({ aborted }) => aborted)]).toEqual([true, [true]]);
    });
});
