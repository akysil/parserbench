import packageJson from '../../../node_modules/udsv/package.json' with { type: 'json' };

import { connector } from './connector';

const { name, version } = packageJson;

export const udsv = {
    connector,
    name,
    version,
};
