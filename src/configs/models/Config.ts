export interface Config {
    connector: (input: { csv: string }) => string[][];
    options: Readonly<Record<string, unknown>>;
    packageName: string;
    version: string;
}
