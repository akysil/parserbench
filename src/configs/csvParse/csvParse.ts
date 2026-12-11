import { name, version } from '../../../node_modules/csv-parse/package.json' with { type: 'json' };

import { connector } from './connector';

export const csvParse = {
    connector,
    connectorUrl: new URL('./connector.ts', import.meta.url),
    name,
    version,
};
