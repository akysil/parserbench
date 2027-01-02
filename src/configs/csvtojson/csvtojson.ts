import packageJson from '../../../node_modules/csvtojson/package.json' with { type: 'json' };

import { options } from './options';
import { parseCsv } from './parseCsv';

const { name: packageName, version } = packageJson;

export const csvtojson = {
    connector: parseCsv,
    options,
    packageName,
    version,
};
