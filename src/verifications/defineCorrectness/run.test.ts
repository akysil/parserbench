import { run } from './run';

vi.mock('../../configs', () => ({
    describeThrown: ({ thrown }: { thrown: unknown }): string => `described ${String(thrown)}`,
    findConnector: ({ packageName }: { packageName: string }): (() => Promise<string[][]>) => {
        if (packageName !== 'a') throw new Error(`No package named ${packageName}`);
        return connector;
    },
}));

let csv: string;
let rows: string[][];
let connector: () => Promise<string[][]>;

describe(run, () => {
    beforeEach(() => {
        csv = 'a,b\r\nc,d\r\n';
        rows = [
            ['a', 'b'],
            ['c', 'd'],
        ];
        connector = (): Promise<string[][]> => Promise.resolve(rows);
    });

    it('passes matching rows', async () => {
        expect(await run({ csv, expectedRows: rows, packageName: 'a' })).toEqual({ passed: true });
    });

    it('reports the first wrong field’s row', async () => {
        connector = (): Promise<string[][]> => Promise.resolve([rows[0], ['c', 'x']]);
        expect(await run({ csv, expectedRows: rows, packageName: 'a' })).toEqual({ error: 'mismatch', row: 2 });
    });

    it('reports the first missing row', async () => {
        connector = (): Promise<string[][]> => Promise.resolve(rows.slice(0, 1));
        expect(await run({ csv, expectedRows: rows, packageName: 'a' })).toEqual({ error: 'mismatch', row: 2 });
    });

    it('reports the first extra row', async () => {
        connector = (): Promise<string[][]> => Promise.resolve([...rows, ['e', 'f']]);
        expect(await run({ csv, expectedRows: rows, packageName: 'a' })).toEqual({ error: 'mismatch', row: 3 });
    });

    it('reports what the connector rejected with', async () => {
        connector = (): Promise<never> => Promise.reject(new Error('bad CSV'));
        expect(await run({ csv, expectedRows: rows, packageName: 'a' })).toEqual({ detail: 'described Error: bad CSV', error: 'throws' });
    });

    it('throws for an unknown package, a harness bug rather than a package failure', async () => {
        await expect(run({ csv, expectedRows: rows, packageName: 'b' })).rejects.toThrow('No package named b');
    });
});
