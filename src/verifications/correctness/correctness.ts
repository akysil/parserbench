import { fileURLToPath } from 'node:url';

import { Fixture } from '../../fixture';
import { Task } from '../../models';

import { run } from './run';

const ENTRY = fileURLToPath(new URL('./run.ts', import.meta.url));

export function correctness({ csv, expectedRows }: Fixture): Task<ReturnType<typeof run>> {
    return { args: { csv, expectedRows }, entry: ENTRY, taskName: 'correctness' };
}
