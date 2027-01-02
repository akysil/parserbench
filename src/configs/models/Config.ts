export interface Config {
    connector: (input: { csv: string }) => Promise<string[][]>;
    options: Readonly<Record<string, unknown>>;
    packageName: string;
    version: string;
}
