import { fixture } from './fixture';
import { metrics } from './metrics';
import { runtimes } from './runtimes';
import { trial, TrialReport } from './trial';
import { verifications } from './verifications';
import { verify, VerifyReport } from './verify';

export async function benchmark(): Promise<{ trialReports: TrialReport[]; verifyReports: VerifyReport[] }> {
    const data = fixture();
    const [metricBundles, verificationBundles] = await Promise.all([
        Promise.all(metrics.map((metric) => metric(data))),
        Promise.all(verifications.map((verification) => verification(data))),
    ]);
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
