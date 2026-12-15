import { Task } from './Task';

export type Bundle<R = unknown> = Omit<Task<R>, 'entry'> & { codeSha: string; script: string };
