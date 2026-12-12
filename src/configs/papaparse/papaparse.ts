import packageJson from '../../../node_modules/papaparse/package.json' with { type: 'json' };

import { connector } from './connector';

const { name, version } = packageJson;

export const papaparse = {
    connector,
    name,
    version,
};
