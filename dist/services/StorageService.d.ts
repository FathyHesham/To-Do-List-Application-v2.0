import type { TaskDetails } from "../types/task.types.js";
export declare class StorageServices {
    private readonly STORAGE_KEY;
    loadTasks(): TaskDetails[];
    saveTasks(task: TaskDetails[]): void;
}
//# sourceMappingURL=StorageService.d.ts.map