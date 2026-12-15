import { Task } from './Task';

declare const outcome: unique symbol;

// `R` is what the page entry returns; the phantom key lets the compiler match bundles to runners.
export type Bundle<R = unknown> = Omit<Task, 'entry'> & { codeSha: string; readonly [outcome]?: R; script: string };
