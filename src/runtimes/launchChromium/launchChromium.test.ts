import { Browser, LaunchOptions } from 'playwright';

import { Bundle, TrialOutcome } from '../../models';

import { CONSTANTS } from './CONSTANTS';
import { launchChromium } from './launchChromium';

vi.mock('playwright', () => ({
    chromium: {
        launch: (options: LaunchOptions): Promise<Browser> => {
            launches.push(options);
            return Promise.resolve(browser);
        },
    },
}));
vi.mock('./run', () => ({
    run: (input: unknown): Promise<TrialOutcome> => {
        calls.push(input);
        return Promise.resolve({ value: 1 });
    },
}));

let bundled: Bundle;
let browser: Browser;
let calls: unknown[];
let closed: boolean;
let launches: LaunchOptions[];

describe(launchChromium, () => {
    beforeEach(() => {
        bundled = { args: { csv: 'csv' }, codeSha: 'code', script: 'script', taskName: 'metric' };
        browser = {
            close: (): Promise<void> => {
                closed = true;
                return Promise.resolve();
            },
            version: (): string => '1',
        } as Browser;
        closed = false;
        calls = [];
        launches = [];
    });

    it('launches Chromium with gc exposed', async () => {
        await launchChromium(bundled);
        expect(launches).toEqual([{ args: [...CONSTANTS.LAUNCH_ARGS] }]);
    });

    it('names the browser and its version', async () => {
        expect(await launchChromium(bundled)).toMatchObject({ runnerName: 'Chromium 1' });
    });

    it('runs a package with the bundled script', async () => {
        const { run } = await launchChromium(bundled);
        expect(await run({ packageName: 'a' })).toEqual({ value: 1 });
        expect(calls).toEqual([{ args: { csv: 'csv', packageName: 'a' }, browser, script: 'script' }]);
    });

    it('closes the browser', async () => {
        const runner = await launchChromium(bundled);
        await runner[Symbol.asyncDispose]();
        expect(closed).toBe(true);
    });
});
