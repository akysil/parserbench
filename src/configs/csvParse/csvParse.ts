import { name, version } from '../../../node_modules/csv-parse/package.json' with { type: 'json' };

import { connector } from './connector';

export const csvParse = {
    connector,
    name,
    version,
};
