import packageJson from '../../../node_modules/papaparse/package.json' with { type: 'json' };

import { CONFIG } from './CONFIG';
import { connector } from './connector';

const { name: packageName, version } = packageJson;
const { OPTIONS: options } = CONFIG;

export const papaparse = {
    connector,
    options,
    packageName,
    version,
};
