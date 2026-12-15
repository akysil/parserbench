import { fileURLToPath } from 'node:url';

import { Fixture } from '../../fixture';
import { Task } from '../../models';

import { run } from './run';

const ENTRY = fileURLToPath(new URL('./run.ts', import.meta.url));

export function batchParseTime({ csv }: Fixture): Task<ReturnType<typeof run>> {
    return { args: { csv }, entry: ENTRY, taskName: 'batchParseTime' };
}
