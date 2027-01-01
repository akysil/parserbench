import packageJson from '../../../node_modules/d3-dsv/package.json' with { type: 'json' };

import { connector } from './connector';

const { name: packageName, version } = packageJson;

export const d3Dsv = {
    connector,
    options: {},
    packageName,
    version,
};
