export type Priority = "high" | "medium" | "low";
type Status = "active" | "complete";
export interface TaskDetails {
    id: number;
    title: string;
    dueDate: string;
    priority: Priority;
    status: Status;
    createdAt: string;
}
export interface NewTask {
    title: string;
    dueDate: string;
    priority: Priority;
}
export {};
//# sourceMappingURL=task.types.d.ts.map