import { csvParse } from './csvParse';
import { csvPipe } from './csvPipe';
import { csvtojson } from './csvtojson';
import { d3Dsv } from './d3Dsv';
import { hucre } from './hucre';
import { jqueryCsv } from './jqueryCsv';
import { Config } from './models';
import { papaparse } from './papaparse';
import { portableCsv } from './portableCsv';
import { supacsv } from './supacsv';
import { udsv } from './udsv';
import { vanillaesCsv } from './vanillaesCsv';

export const configs = [papaparse, d3Dsv, csvParse, udsv, hucre, portableCsv, vanillaesCsv, jqueryCsv, csvPipe, supacsv, csvtojson] as const satisfies readonly Config[];
