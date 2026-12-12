import { Entry } from './Entry';

export interface Run {
    codeSha: string;
    entries: Entry[];
    envSha: string;
    fixtureSha: string;
}
