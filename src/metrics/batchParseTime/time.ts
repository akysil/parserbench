import { Config, describeThrown } from '../../configs';
import { TrialOutcome } from '../../models';

export function time({ connector, csv }: { connector: Config['connector']; csv: string }): TrialOutcome {
    try {
        const start = performance.now();
        connector({ csv });
        return { value: performance.now() - start };
    } catch (thrown) {
        return { detail: describeThrown({ thrown }), error: 'throws' };
    }
}
