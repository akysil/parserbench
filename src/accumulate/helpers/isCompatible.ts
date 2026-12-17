import { isEqual, map } from 'lodash-es';

import { ReportKeys } from '../../models';
import { TrialReport } from '../../trial';
import { TrialResult } from '../models';

export function isCompatible({ report, result }: { report: TrialReport; result: TrialResult }): boolean {
    return isEqual(ReportKeys.parse(result), ReportKeys.parse(report)) && isEqual(map(result.entries, 'packageName'), map(report.entries, 'packageName'));
}
