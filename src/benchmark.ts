import { Fixture } from './fixture';
import { metrics } from './metrics';
import { Bundle, Runner } from './models';
import { runtimes } from './runtimes';
import { trial, TrialReport } from './trial';
import { verifications } from './verifications';
import { verify, VerifyReport } from './verify';

export async function benchmark({ fixture }: { fixture: Fixture }): Promise<{ trialReports: TrialReport[]; verifyReports: VerifyReport[] }> {
    const [metricBundles, verificationBundles] = await Promise.all([
        Promise.all(metrics.map((metric) => metric(fixture))),
        Promise.all(verifications.map((verification) => verification(fixture))),
    ]);
    const trialReports: TrialReport[] = [];
    const verifyReports: VerifyReport[] = [];
    for (const runtime of runtimes) {
        for (const bundled of verificationBundles) verifyReports.push(await withRunner({ bundled, runtime, use: (runner) => verify({ ...fixture, ...bundled, ...runner }) }));
        for (const bundled of metricBundles) trialReports.push(await withRunner({ bundled, runtime, use: (runner) => trial({ ...fixture, ...bundled, ...runner }) }));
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
