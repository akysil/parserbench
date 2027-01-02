import { Config } from '../models';

import { findConnector } from './findConnector';

vi.mock('../configs', () => ({
    get configs(): Config[] {
        return configs;
    },
}));

let configs: Config[];

describe(findConnector, () => {
    beforeEach(() => {
        configs = [{ connector: (): Promise<string[][]> => Promise.resolve([]), options: {}, packageName: 'a', version: '1.0.0' }];
    });

    it("returns the named package's connector", () => {
        expect(findConnector({ packageName: 'a' })).toBe(configs[0].connector);
    });

    it('throws for an unknown package', () => {
        expect(() => findConnector({ packageName: 'b' })).toThrow('No package named b');
    });
});
