import packageJson from '../../../node_modules/@portable/csv/package.json' with { type: 'json' };

import { parseCsv } from './parseCsv';

const { name: packageName, version } = packageJson;

export const portableCsv = {
    connector: parseCsv,
    options: {},
    packageName,
    version,
};
