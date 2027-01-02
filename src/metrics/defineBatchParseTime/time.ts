import { Config, describeThrown } from '../../configs';
import { TrialOutcome } from '../../models';

export async function time({ connector, csv }: { connector: Config['connector']; csv: string }): Promise<TrialOutcome> {
    try {
        const start = performance.now();
        await connector({ csv });
        return { value: performance.now() - start };
    } catch (thrown) {
        return { detail: describeThrown({ thrown }), error: 'throws' };
    }
}
