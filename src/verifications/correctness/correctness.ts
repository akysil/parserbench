import { fileURLToPath } from 'node:url';

import { bundle } from '../../bundle';
import { Fixture } from '../../fixture';
import { Bundle } from '../../models';

import { run } from './run';

const ENTRY = fileURLToPath(new URL('./run.ts', import.meta.url));

export function correctness({ csv, expectedRows }: Fixture): Promise<Bundle<ReturnType<typeof run>>> {
    return bundle<ReturnType<typeof run>>({ args: { csv, expectedRows }, entry: ENTRY, taskName: 'correctness' });
}
