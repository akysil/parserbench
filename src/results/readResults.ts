import { readFileSync } from 'node:fs';

import { Results } from '../models';
import { schema } from '../schema';

import { CONSTANTS } from './CONSTANTS';

const { RESULTS_URL } = CONSTANTS;

export function readResults(): Results {
    return schema.Results.parse(JSON.parse(readFileSync(RESULTS_URL, 'utf8')));
}
