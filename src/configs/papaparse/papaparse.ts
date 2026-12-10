import { name, version } from '../../../node_modules/papaparse/package.json' with { type: 'json' };

import { connector } from './connector';

export const papaparse = {
    connector,
    name,
    version,
};
