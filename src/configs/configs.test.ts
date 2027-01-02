import { map } from 'lodash-es';

import { configs } from './configs';

describe('configs', () => {
    it('names each package', () => {
        expect(map(configs, 'packageName')).toEqual([
            'papaparse',
            'd3-dsv',
            'csv-parse',
            'udsv',
            'hucre',
            '@portable/csv',
            '@vanillaes/csv',
            'jquery-csv',
            'csv-pipe',
            'supacsv',
            'csvtojson',
        ]);
    });
});
