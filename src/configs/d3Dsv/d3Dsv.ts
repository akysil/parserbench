import { name, version } from '../../../node_modules/d3-dsv/package.json' with { type: 'json' };

import { connector } from './connector';

export const d3Dsv = {
    connector,
    connectorUrl: new URL('./connector.ts', import.meta.url),
    name,
    version,
};
