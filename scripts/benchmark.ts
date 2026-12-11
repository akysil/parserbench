import { stdout } from 'node:process';

import { runBenchmark } from './benchmark/runBenchmark';

stdout.write(JSON.stringify(await runBenchmark(), null, 4) + '\n');
