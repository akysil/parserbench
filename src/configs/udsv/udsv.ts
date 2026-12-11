import { name, version } from '../../../node_modules/udsv/package.json' with { type: 'json' };

import { connector } from './connector';

export const udsv = {
    connector,
    connectorUrl: new URL('./connector.ts', import.meta.url),
    name,
    version,
};
