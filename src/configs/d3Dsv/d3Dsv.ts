import packageJson from '../../../node_modules/d3-dsv/package.json' with { type: 'json' };

import { connector } from './connector';

const { name, version } = packageJson;

export const d3Dsv = {
    connector,
    name,
    version,
};
