// ===========================================
// Storage Service (LocalStorage Management)
// ===========================================
// Create Class "StorageServices"
export class StorageServices {
    STORAGE_KEY = "tasks";
    // Create "loadTasks" Function
    loadTasks() {
        try {
            // Get Tasks Form LocalStorage Using "STORAGE_KEY"
            const taskJson = localStorage.getItem(this.STORAGE_KEY);
            if (!taskJson)
                return [];
            // Convert Tasks Json To Object With Type "TaskDetails[]"
            const tasks = JSON.parse(taskJson);
            return tasks;
        }
        catch (error) {
            console.error(`Error Loading Tasks: ${error}`);
            return [];
        }
    }
    // Create "SaveTasks" Function
    saveTasks(task) {
        try {
            // Convert Tasks Object To Json
            const taskJson = JSON.stringify(task);
            // Saving Task In LocalStorage With "STORAGE_KEY" & Json
            localStorage.setItem(this.STORAGE_KEY, taskJson);
        }
        catch (error) {
            console.error(`Error Saving Tasks: ${error}`);
        }
    }
}
//# sourceMappingURL=StorageService.js.map