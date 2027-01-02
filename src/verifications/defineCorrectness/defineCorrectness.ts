import { fileURLToPath } from 'node:url';

import { CONSTANTS } from '../../CONSTANTS';
import { Fixture } from '../../generateFixture';
import { Task } from '../../models';

import { run } from './run';

const { CORRECTNESS } = CONSTANTS;
const ENTRY = fileURLToPath(new URL('./run.ts', import.meta.url));

export function defineCorrectness({ csv, expectedRows }: Fixture): Task<Awaited<ReturnType<typeof run>>> {
    return { args: { csv, expectedRows }, entry: ENTRY, taskName: CORRECTNESS };
}
