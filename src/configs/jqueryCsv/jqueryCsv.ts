import packageJson from '../../../node_modules/jquery-csv/package.json' with { type: 'json' };

import { parseCsv } from './parseCsv';

const { name: packageName, version } = packageJson;

export const jqueryCsv = {
    connector: parseCsv,
    options: {},
    packageName,
    version,
};
