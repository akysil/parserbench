import type { Browser } from 'playwright';
import { chromium } from 'playwright';

import { CONSTANTS } from './CONSTANTS';

const { LAUNCH_ARGS } = CONSTANTS;

export function launch(): Promise<Browser> {
    return chromium.launch({ args: [...LAUNCH_ARGS] });
}
