import { connector } from './connector';

describe('connector', () => {
    it('parses CSV to string[][]', () => {
        expect(connector('a,b\n1,2')).toEqual([
            ['a', 'b'],
            ['1', '2'],
        ]);
    });
});
