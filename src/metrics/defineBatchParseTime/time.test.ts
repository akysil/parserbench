import { time } from './time';

vi.mock('../../configs', () => ({
    describeThrown: ({ thrown }: { thrown: unknown }): string => `described ${String(thrown)}`,
}));

describe(time, () => {
    it('times only the connector call', () => {
        vi.spyOn(performance, 'now').mockReturnValueOnce(10).mockReturnValueOnce(13).mockReturnValue(99);
        expect(time({ connector: () => [], csv: 'csv' })).toEqual({ value: 3 });
    });

    it('reports what the connector threw', () => {
        function throwError(): never {
            throw new Error('bad CSV');
        }
        expect(time({ connector: throwError, csv: 'csv' })).toEqual({ detail: 'described Error: bad CSV', error: 'throws' });
    });
});
