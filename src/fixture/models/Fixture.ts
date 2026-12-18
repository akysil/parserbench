export interface Fixture {
    csv: string;
    expectedRows: string[][];
    fixtureSha: string;
    rowCount: number;
}
