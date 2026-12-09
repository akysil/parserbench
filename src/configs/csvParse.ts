import { parse } from 'csv-parse/browser/esm/sync';

import metadata from '../../node_modules/csv-parse/package.json' with { type: 'json' };

export const csvParse = {
    connector: (csv: string): string[][] => parse(csv),
    name: metadata.name,
    version: metadata.version,
};
