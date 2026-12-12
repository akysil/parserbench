import { encodeRow } from './encodeRow';

describe(encodeRow, () => {
    it('quotes fields containing commas, quotes or line breaks', () => {
        expect(encodeRow({ row: ['plain', '', 'a,b', 'a"b', 'a\rb', 'a\nb'] })).toBe('plain,,"a,b","a""b","a\rb","a\nb"\r\n');
    });

    it('quotes every field when requested', () => {
        expect(encodeRow({ quote: true, row: ['plain', ''] })).toBe('"plain",""\r\n');
    });
});
