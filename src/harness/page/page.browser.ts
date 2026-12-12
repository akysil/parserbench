import { find } from 'lodash-es';

import { configs } from '../../configs';
import { CONSTANTS } from '../CONSTANTS';

import { LABELS } from './LABELS';
import { Sample } from './models';
import { sample } from './sample';

const { CSV_PATH, ROWS_PATH } = CONSTANTS;
const { SETUP_FAILED } = LABELS;

declare global {
    interface Window {
        prepare: (name: string) => Promise<void>;
        run: () => Sample;
    }
}

window.prepare = async (name): Promise<void> => {
    const config = find(configs, { name });
    const [csvResponse, rowsResponse] = await Promise.all([fetch(CSV_PATH), fetch(ROWS_PATH)]);
    if (config === undefined || !crossOriginIsolated || !csvResponse.ok || !rowsResponse.ok) {
        throw new Error(`${SETUP_FAILED} ${name}`);
    }
    const [csv, expectedRows] = await Promise.all([csvResponse.text(), rowsResponse.json() as Promise<string[][]>]);
    const { connector } = config;
    window.run = (): Sample => sample(connector, csv, expectedRows);
    (globalThis as typeof globalThis & { gc: () => void }).gc();
};
