import { over } from 'lodash-es';

import { bundle } from './bundle';
import { generateFixture } from './generateFixture';
import { metrics } from './metrics';
import { TrialReport, VerifyReport } from './models';
import { runtimes } from './runtimes';
import { trial } from './trial';
import { verifications } from './verifications';
import { verify } from './verify';

export async function benchmark(): Promise<{ trialReports: TrialReport[]; verifyReports: VerifyReport[] }> {
    const data = generateFixture();
    const metricBundles = await Promise.all(over(metrics)(data).map(bundle));
    const verificationBundles = await Promise.all(over(verifications)(data).map(bundle));
    const trialReports: TrialReport[] = [];
    const verifyReports: VerifyReport[] = [];
    for (const runtime of runtimes) {
        for (const bundled of verificationBundles) {
            await using runner = await runtime(bundled);
            verifyReports.push(await verify({ ...data, ...bundled, ...runner }));
        }
        for (const bundled of metricBundles) {
            await using runner = await runtime(bundled);
            trialReports.push(await trial({ ...data, ...bundled, ...runner }));
        }
    }
    return { trialReports, verifyReports };
}
