import packageJson from '../../../node_modules/csv-parse/package.json' with { type: 'json' };

import { parseCsv } from './parseCsv';

const { name: packageName, version } = packageJson;

export const csvParse = {
    connector: parseCsv,
    options: {},
    packageName,
    version,
};
