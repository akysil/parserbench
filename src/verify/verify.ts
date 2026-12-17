import { configs } from '../configs';
import { Fixture } from '../fixture';
import { Bundle, Runner } from '../models';
import { schema } from '../schema';

import { VerifyEntry, VerifyOutcome, VerifyReport } from './models';

export async function verify({ run, ...keys }: Bundle<VerifyOutcome> & Fixture & Runner<VerifyOutcome>): Promise<VerifyReport> {
    const entries: VerifyEntry[] = [];
    for (const { packageName, version } of configs) entries.push({ ...(await run({ packageName })), packageName, version });
    return { ...schema.ReportKeys.parse(keys), entries };
}
