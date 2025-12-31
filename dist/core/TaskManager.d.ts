import type { TaskDetails, NewTask } from "../types/task.types.js";
import { StorageServices } from "../services/StorageService.js";
export declare class TaskManager {
    private storageServices;
    private tasks;
    constructor(storageServices: StorageServices);
    addTask(newData: NewTask): TaskDetails;
    updateStatusTask(taskId: number): TaskDetails | null;
    deleteTask(taskId: number): boolean;
    getActiveTasks(): TaskDetails[];
    getCompletedTasks(): TaskDetails[];
}
//# sourceMappingURL=TaskManager.d.ts.map