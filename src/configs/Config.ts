export interface Config {
    connector: (csv: string) => string[][];
    name: string;
    version: string;
}
