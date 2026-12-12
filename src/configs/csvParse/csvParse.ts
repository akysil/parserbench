import packageJson from '../../../node_modules/csv-parse/package.json' with { type: 'json' };

import { connector } from './connector';

const { name, version } = packageJson;

export const csvParse = {
    connector,
    name,
    version,
};
