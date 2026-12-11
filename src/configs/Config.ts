export interface Config {
    connector: (csv: string) => string[][];
    connectorUrl: URL;
    name: string;
    version: string;
}
