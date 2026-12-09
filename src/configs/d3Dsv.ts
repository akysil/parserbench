import { csvParseRows } from 'd3-dsv';

import metadata from '../../node_modules/d3-dsv/package.json' with { type: 'json' };

export const d3Dsv = {
    connector: (csv: string): string[][] => csvParseRows(csv),
    name: metadata.name,
    version: metadata.version,
};
