import { benchmark } from './benchmark';
import { Bundle, Runner } from './models';

vi.mock('./fixture', () => ({
    fixture: (): typeof data => data,
}));
vi.mock('./metrics', () => ({
    metrics: [(): Promise<Bundle> => Promise.resolve({ ...bundled, taskName: 'metric' })],
}));
vi.mock('./verifications', () => ({
    verifications: [(): Promise<Bundle> => Promise.resolve({ ...bundled, taskName: 'verification' })],
}));
vi.mock('./runtimes', () => ({
    runtimes: [
        ({ taskName }: Bundle): Promise<Runner<unknown>> => {
            events.push(`open ${taskName}`);
            return Promise.resolve({
                run: vi.fn(),
                runnerName: 'Chromium 1',
                [Symbol.asyncDispose]: (): Promise<void> => {
                    events.push(`close ${taskName}`);
                    return Promise.resolve();
                },
            });
        },
    ],
}));
vi.mock('./trial', () => ({
    trial: ({ taskName }: Bundle): Promise<unknown> => (failing ? Promise.reject(new Error('browser gone')) : Promise.resolve({ trialed: taskName })),
}));
vi.mock('./verify', () => ({
    verify: ({ taskName }: Bundle): Promise<unknown> => Promise.resolve({ verified: taskName }),
}));

const bundled = { args: {}, codeSha: 'code', script: 'script' };
const data = { csv: 'csv', expectedRows: [], fixtureSha: 'fixture' };
let events: string[];
let failing: boolean;

describe(benchmark, () => {
    beforeEach(() => {
        events = [];
        failing = false;
    });

    it('reports each task in each runtime, closing each runner', async () => {
        expect(await benchmark()).toEqual({ trialReports: [{ trialed: 'metric' }], verifyReports: [{ verified: 'verification' }] });
        expect(events).toEqual(['open verification', 'close verification', 'open metric', 'close metric']);
    });

    it('closes the runner when a task rejects', async () => {
        failing = true;
        await expect(benchmark()).rejects.toThrow('browser gone');
        expect(events).toEqual(['open verification', 'close verification', 'open metric', 'close metric']);
    });
});
