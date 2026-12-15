import { Failure } from './Failure';

export interface Runner<R> {
    close: () => Promise<void>;
    run: (input: { packageName: string }) => Promise<Failure | R>;
    runnerName: string;
}
