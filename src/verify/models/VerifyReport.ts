import { VerifyEntry } from './VerifyEntry';

export interface VerifyReport {
    codeSha: string;
    entries: VerifyEntry[];
    fixtureSha: string;
    runnerName: string;
    taskName: string;
}
