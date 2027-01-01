import packageJson from '../../../node_modules/csv-parse/package.json' with { type: 'json' };

import { connector } from './connector';

const { name: packageName, version } = packageJson;

export const csvParse = {
    connector,
    options: {},
    packageName,
    version,
};
