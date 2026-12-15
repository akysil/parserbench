import { find } from 'lodash-es';

import { configs } from '../configs';
import { LABELS } from '../LABELS';
import { Config } from '../models';

const { UNKNOWN } = LABELS;

// An unknown package name is a harness bug.
export function findConnector({ packageName }: { packageName: string }): Config['connector'] {
    const config = find(configs, { packageName });
    if (config === undefined) {
        throw new Error(`${UNKNOWN} ${packageName}`);
    }
    return config.connector;
}
