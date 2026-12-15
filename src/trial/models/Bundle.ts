import { Task } from './Task';

export type Bundle = Omit<Task, 'entry'> & { codeSha: string; script: string };
