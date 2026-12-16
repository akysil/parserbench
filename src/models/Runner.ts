import { Failure } from './Failure';

export interface Runner<R> extends AsyncDisposable {
    run: (input: { packageName: string }) => Promise<Failure | R>;
    runnerName: string;
}
