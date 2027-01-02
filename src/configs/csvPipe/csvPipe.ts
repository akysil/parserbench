import packageJson from '../../../node_modules/csv-pipe/package.json' with { type: 'json' };

import { options } from './options';
import { parseCsv } from './parseCsv';

const { name: packageName, version } = packageJson;

export const csvPipe = {
    connector: parseCsv,
    options,
    packageName,
    version,
};
