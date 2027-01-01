import { describeOptions } from './describeOptions';

describe(describeOptions, () => {
    it('writes data and functions as source text', () => {
        const options = { delimiter: ',', header: (): string[] => [], skipEmptyLines: true };
        expect(describeOptions({ options })).toEqual({ delimiter: '","', header: '() => []', skipEmptyLines: 'true' });
    });
});
