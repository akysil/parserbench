export type Failure = { detail: string; error: 'throws' } | { error: 'crash' | 'timeout' };
