import { chromium as playwright } from 'playwright';

import { Bundle, Runner } from '../../models';

import { CONSTANTS } from './CONSTANTS';
import { run } from './run';

const { LAUNCH_ARGS } = CONSTANTS;

export async function chromium<R>({ args, script }: Bundle<R>): Promise<Runner<R>> {
    const browser = await playwright.launch({ args: [...LAUNCH_ARGS] });
    return {
        run: ({ packageName }) => run<R>({ args: { ...args, packageName }, browser, script }),
        runnerName: `Chromium ${browser.version()}`,
        [Symbol.asyncDispose]: () => browser.close(),
    };
}
