import { fixture } from './fixture';
import { metrics } from './metrics';
import { Bundle, Runner } from './models';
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
        for (const bundled of verificationBundles) verifyReports.push(await withRunner({ bundled, runtime, use: (runner) => verify({ ...data, ...bundled, ...runner }) }));
        for (const bundled of metricBundles) trialReports.push(await withRunner({ bundled, runtime, use: (runner) => trial({ ...data, ...bundled, ...runner }) }));
    }
    return { trialReports, verifyReports };
}

async function withRunner<R, T>({
    bundled,
    runtime,
    use,
}: {
    bundled: Bundle<R>;
    runtime: (bundled: Bundle<R>) => Promise<Runner<R>>;
    use: (runner: Runner<R>) => Promise<T>;
}): Promise<T> {
    const runner = await runtime(bundled);
    try {
        return await use(runner);
    } finally {
        await runner.close();
    }
}
