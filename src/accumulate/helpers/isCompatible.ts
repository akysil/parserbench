import { isEqual, map } from 'lodash-es';

import { schema } from '../../schema';
import { TrialReport } from '../../trial';
import { TrialResult } from '../models';

export function isCompatible({ report, result }: { report: TrialReport; result: TrialResult }): boolean {
    return isEqual(schema.ReportKeys.parse(result), schema.ReportKeys.parse(report)) && isEqual(map(result.entries, 'packageName'), map(report.entries, 'packageName'));
}
