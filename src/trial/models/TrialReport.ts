import { ReportKeys } from '../../models';

import { TrialEntry } from './TrialEntry';

export type TrialReport = ReportKeys & { entries: TrialEntry[] };
