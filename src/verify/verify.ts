import { configs } from '../configs';
import { Fixture } from '../fixture';
import { Bundle, Runner } from '../models';

import { VerifyEntry, VerifyOutcome, VerifyReport } from './models';

export async function verify({ codeSha, fixtureSha, run, runnerName, taskName }: Bundle<VerifyOutcome> & Fixture & Runner<VerifyOutcome>): Promise<VerifyReport> {
    const entries: VerifyEntry[] = [];
    for (const { packageName, version } of configs) entries.push({ ...(await run({ packageName })), packageName, version });
    return { entries, key: { codeSha, fixtureSha, runnerName, taskName } };
}
