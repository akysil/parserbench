import { fileURLToPath } from 'node:url';

import { CONSTANTS } from '../../CONSTANTS';
import { Fixture } from '../../fixture';
import { Task } from '../../models';

import { run } from './run';

const { BATCH_PARSE_TIME } = CONSTANTS;
const ENTRY = fileURLToPath(new URL('./run.ts', import.meta.url));

export function batchParseTime({ csv }: Fixture): Task<ReturnType<typeof run>> {
    return { args: { csv }, entry: ENTRY, taskName: BATCH_PARSE_TIME };
}
