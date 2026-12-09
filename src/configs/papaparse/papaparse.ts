import metadata from 'papaparse/package.json' with { type: 'json' };

import { connector } from './connector';

export const papaparse = {
    connector,
    name: metadata.name,
    version: metadata.version,
};
