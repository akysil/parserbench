import { stdout } from 'node:process';

import { fixture } from '../src/fixture';
import { metrics } from '../src/metrics';
import { runtimes } from '../src/runtimes';
import { trial, TrialOutcome, TrialReport } from '../src/trial';
import { verifications } from '../src/verifications';
import { verify, VerifyOutcome, VerifyReport } from '../src/verify';

const data = fixture();
const verificationBundles = await Promise.all(verifications.map((verification) => verification(data)));
const metricBundles = await Promise.all(metrics.map((metric) => metric(data)));
const output: { trialReports: TrialReport[]; verifyReports: VerifyReport[] } = { trialReports: [], verifyReports: [] };

for (const runtime of runtimes) {
    for (const bundled of verificationBundles) {
        const runner = await runtime<VerifyOutcome>(bundled);
        try {
            output.verifyReports.push(await verify({ ...data, ...bundled, ...runner }));
        } finally {
            await runner.close();
        }
    }
    for (const bundled of metricBundles) {
        const runner = await runtime<TrialOutcome>(bundled);
        try {
            output.trialReports.push(await trial({ ...data, ...bundled, ...runner }));
        } finally {
            await runner.close();
        }
    }
}

stdout.write(`${JSON.stringify(output, null, 4)}\n`);
