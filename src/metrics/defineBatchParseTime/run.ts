import { findConnector } from '../../configs';
import { TrialOutcome } from '../../models';

import { time } from './time';

export function run({ csv, packageName }: { csv: string; packageName: string }): Promise<TrialOutcome> {
    return time({ connector: findConnector({ packageName }), csv });
}
