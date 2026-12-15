import { configs } from '../configs';
import { Fixture } from '../fixture';
import { Bundle, Runner } from '../trial';

import { VerifyEntry, VerifyOutcome, VerifyReport } from './models';

export async function verify({ codeSha, fixtureSha, run, runnerName, taskName }: Bundle & Fixture & Runner<VerifyOutcome>): Promise<VerifyReport> {
    const entries: VerifyEntry[] = [];
    for (const { packageName, version } of configs) entries.push({ ...(await run({ packageName })), packageName, version });
    return { codeSha, entries, fixtureSha, runnerName, taskName };
}
