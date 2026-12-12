import { configs } from './configs';

describe('configs', () => {
    it('names each package', () => {
        expect(configs.map(({ name }) => name)).toEqual(['papaparse', 'd3-dsv', 'csv-parse', 'udsv']);
    });
});
