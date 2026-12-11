import type { Config } from './Config';
import { csvParse } from './csvParse';
import { d3Dsv } from './d3Dsv';
import { papaparse } from './papaparse';
import { udsv } from './udsv';

export const configs = [papaparse, d3Dsv, csvParse, udsv] as const satisfies readonly Config[];
