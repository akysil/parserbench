import { ReportKeys } from '../../models';

import { VerifyEntry } from './VerifyEntry';

export type VerifyReport = ReportKeys & { entries: VerifyEntry[] };
