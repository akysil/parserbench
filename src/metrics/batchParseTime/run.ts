import { findConnector } from '../../configs';
import { TrialOutcome } from '../../trial';

import { time } from './time';

export function run({ csv, packageName }: { csv: string; packageName: string }): TrialOutcome {
    return time({ connector: findConnector({ packageName }), csv });
}
