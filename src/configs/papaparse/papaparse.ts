import packageJson from '../../../node_modules/papaparse/package.json' with { type: 'json' };

import { connector } from './connector';
import { options } from './options';

const { name: packageName, version } = packageJson;

export const papaparse = {
    connector,
    options,
    packageName,
    version,
};
