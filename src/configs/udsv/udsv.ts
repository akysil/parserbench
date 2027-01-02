import packageJson from '../../../node_modules/udsv/package.json' with { type: 'json' };

import { options } from './options';
import { parseCsv } from './parseCsv';

const { name: packageName, version } = packageJson;

export const udsv = {
    connector: parseCsv,
    options,
    packageName,
    version,
};
