import { fileURLToPath } from 'node:url';

import { bundle } from '../../bundle';
import { Fixture } from '../../fixture';
import { Bundle } from '../../trial';

const ENTRY = fileURLToPath(new URL('./run.ts', import.meta.url));

export function batchParseTime({ csv }: Fixture): Promise<Bundle> {
    return bundle({ args: { csv }, entry: ENTRY, taskName: 'batchParseTime' });
}
