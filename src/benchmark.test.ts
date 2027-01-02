import { benchmark } from './benchmark';
import { Fixture } from './generateFixture';
import { Bundle, Runner, Task } from './models';

vi.mock('./generateFixture', () => ({
    generateFixture: (): Fixture => data,
}));
vi.mock('./bundle', () => ({
    bundle: ({ taskName }: Task): Promise<Bundle> => Promise.resolve({ args: {}, codeSha: 'code', script: 'script', taskName }),
}));
vi.mock('./metrics', () => ({
    metrics: [(): Partial<Task> => ({ taskName: 'metric' })],
}));
vi.mock('./verifications', () => ({
    verifications: [(): Partial<Task> => ({ taskName: 'verification' })],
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

let data: Fixture;
let events: string[];
let failing: boolean;

describe(benchmark, () => {
    beforeEach(() => {
        data = { csv: 'csv', expectedRows: [], fixtureSha: 'fixture', rowCount: 0 };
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
