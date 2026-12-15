import { stdout } from 'node:process';

import { benchmark } from '../src/benchmark';
import { fixture } from '../src/fixture';

stdout.write(`${JSON.stringify(await benchmark({ fixture: fixture() }), null, 4)}\n`);
