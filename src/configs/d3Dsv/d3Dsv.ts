import packageJson from '../../../node_modules/d3-dsv/package.json' with { type: 'json' };

import { parseCsv } from './parseCsv';

const { name: packageName, version } = packageJson;

export const d3Dsv = {
    connector: parseCsv,
    options: {},
    packageName,
    version,
};
