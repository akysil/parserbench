export interface Config {
    connector: (input: { csv: string }) => string[][];
    packageName: string;
    version: string;
}
