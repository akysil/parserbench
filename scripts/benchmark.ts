import { stdout } from 'node:process';

import { benchmark } from '../src/benchmark';

stdout.write(`${JSON.stringify(await benchmark(), null, 4)}\n`);
