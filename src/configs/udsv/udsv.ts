import packageJson from '../../../node_modules/udsv/package.json' with { type: 'json' };

import { connector } from './connector';
import { options } from './options';

const { name: packageName, version } = packageJson;

export const udsv = {
    connector,
    options,
    packageName,
    version,
};
