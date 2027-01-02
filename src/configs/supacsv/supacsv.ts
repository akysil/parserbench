import packageJson from '../../../node_modules/supacsv/package.json' with { type: 'json' };

import { options } from './options';
import { parseCsv } from './parseCsv';

const { name: packageName, version } = packageJson;

export const supacsv = {
    connector: parseCsv,
    options,
    packageName,
    version,
};
