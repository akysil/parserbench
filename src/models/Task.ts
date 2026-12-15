export interface Task {
    args: Record<string, unknown>;
    entry: string;
    taskName: string;
}
