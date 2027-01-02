import packageJson from '../../../node_modules/papaparse/package.json' with { type: 'json' };

import { options } from './options';
import { parseCsv } from './parseCsv';

const { name: packageName, version } = packageJson;

export const papaparse = {
    connector: parseCsv,
    options,
    packageName,
    version,
};
