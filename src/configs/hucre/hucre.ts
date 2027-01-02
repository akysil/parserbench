import packageJson from '../../../node_modules/hucre/package.json' with { type: 'json' };

import { parseCsv } from './parseCsv';

const { name: packageName, version } = packageJson;

export const hucre = {
    connector: parseCsv,
    options: {},
    packageName,
    version,
};
