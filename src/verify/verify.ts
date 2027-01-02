import { configs, describeOptions } from '../configs';
import { Fixture } from '../generateFixture';
import { Bundle, Runner, VerifyEntry, VerifyOutcome, VerifyReport } from '../models';

export async function verify({ codeSha, fixtureSha, run, runnerName, taskName }: Bundle<VerifyOutcome> & Fixture & Runner<VerifyOutcome>): Promise<VerifyReport> {
    const entries: VerifyEntry[] = [];
    for (const { options, packageName, version } of configs) {
        entries.push({ ...(await run({ packageName })), options: describeOptions({ options }), packageName, version });
    }
    return { entries, key: { codeSha, fixtureSha, runnerName, taskName } };
}
