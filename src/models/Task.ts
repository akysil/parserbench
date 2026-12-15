declare const outcome: unique symbol;

// `R` is what the page entry returns; the phantom key lets the compiler match tasks to runners.
export interface Task<R = unknown> {
    args: Record<string, unknown>;
    entry: string;
    readonly [outcome]?: R;
    taskName: string;
}
