import packageJson from '../../../node_modules/udsv/package.json' with { type: 'json' };

import { CONFIG } from './CONFIG';
import { connector } from './connector';

const { name: packageName, version } = packageJson;
const { OPTIONS: options } = CONFIG;

export const udsv = {
    connector,
    options,
    packageName,
    version,
};
