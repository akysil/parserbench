import { configs } from '../configs';
import { Fixture } from '../fixture';
import { Bundle, Runner } from '../models';

import { VerifyEntry, VerifyOutcome, VerifyReport } from './models';

export async function verify({ codeSha, fixtureSha, run, runnerName, taskName }: Bundle<VerifyOutcome> & Fixture & Runner<VerifyOutcome>): Promise<VerifyReport> {
    const entries: Record<string, VerifyEntry> = {};
    for (const { packageName, version } of configs) entries[packageName] = { ...(await run({ packageName })), version };
    return { basis: { codeSha, fixtureSha }, entries, identity: { runnerName, taskName } };
}
