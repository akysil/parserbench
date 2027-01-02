import packageJson from '../../../node_modules/@vanillaes/csv/package.json' with { type: 'json' };

import { parseCsv } from './parseCsv';

const { name: packageName, version } = packageJson;

export const vanillaesCsv = {
    connector: parseCsv,
    options: {},
    packageName,
    version,
};
