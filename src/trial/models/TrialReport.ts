import { TrialEntry } from './TrialEntry';

export interface TrialReport {
    codeSha: string;
    entries: TrialEntry[];
    fixtureSha: string;
    runnerName: string;
    taskName: string;
}
