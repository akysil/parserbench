import { csvParse } from './csvParse';
import { d3Dsv } from './d3Dsv';
import type { Config } from './models';
import { papaparse } from './papaparse';
import { udsv } from './udsv';

export const configs = [papaparse, d3Dsv, csvParse, udsv] as const satisfies readonly Config[];
