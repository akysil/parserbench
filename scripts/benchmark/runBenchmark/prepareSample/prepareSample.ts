import type { Config } from '../../../../src/configs/Config';
import type { Sample } from '../sample';
import { sample } from '../sample';

declare global {
    interface Window {
        prepareSample: typeof prepareSample;
    }
}

window.prepareSample = prepareSample;

async function prepareSample(connectorUrl: string, csvUrl: string, expectedRowsUrl: string): Promise<() => Sample> {
    const [{ connector }, csvResponse, expectedRowsResponse] = await Promise.all([
        import(connectorUrl) as Promise<Pick<Config, 'connector'>>,
        fetch(csvUrl),
        fetch(expectedRowsUrl),
    ]);
    if (!crossOriginIsolated || !csvResponse.ok || !expectedRowsResponse.ok) {
        throw new Error('Benchmark page setup failed');
    }

    const [csv, expectedRows] = await Promise.all([csvResponse.text(), expectedRowsResponse.json() as Promise<string[][]>]);
    const { gc } = globalThis as typeof globalThis & { gc: () => void };
    gc();

    return () => sample(connector, csv, expectedRows);
}
