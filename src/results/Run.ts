export type Entry = ({ batchParseTime: number } | { error: string }) & { name: string; version: string };

export interface Run {
    codeSha: string;
    entries: Entry[];
    envSha: string;
    fixtureSha: string;
}
