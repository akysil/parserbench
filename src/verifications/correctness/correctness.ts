import { fileURLToPath } from 'node:url';

import { bundle } from '../../bundle';
import { Fixture } from '../../fixture';
import { Bundle } from '../../trial';

const ENTRY = fileURLToPath(new URL('./run.ts', import.meta.url));

export function correctness({ csv, expectedRows }: Fixture): Promise<Bundle> {
    return bundle({ args: { csv, expectedRows }, entry: ENTRY, taskName: 'correctness' });
}
