import { configs } from './configs';

describe('configs', () => {
    it.each(configs)('$name parses CSV to string[][]', ({ connector }) => {
        expect(connector('a,b\n1,2')).toEqual([
            ['a', 'b'],
            ['1', '2'],
        ]);
    });
});
