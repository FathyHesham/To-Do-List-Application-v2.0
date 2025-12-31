import { StorageServices } from "../services/StorageService.js";
// ===========================================
// Tasks Manager (Business Logic)
// ===========================================
// Create Class "TaskManager"
export class TaskManager {
    storageServices;
    tasks = [];
    constructor(storageServices) {
        this.storageServices = storageServices;
        this.storageServices = storageServices;
        // Load tasks from storage into the manager's tasks array
        this.tasks = this.storageServices.loadTasks();
    }
    addTask(newData) {
        // Create New Object From "NewTask" With "TaskDetails"
        const newTask = {
            id: Date.now(),
            title: newData.title,
            dueDate: newData.dueDate,
            priority: newData.priority,
            status: "active",
            createdAt: new Date().toISOString(),
        };
        // Add New Task In Task Array
        this.tasks.push(newTask);
        this.storageServices.saveTasks(this.tasks);
        return newTask;
    }
    // Updating Status "active | complete" For Each Task
    updateStatusTask(taskId) {
        // Find The Task ID
        const task = this.tasks.find((value) => value.id === taskId);
        if (!task)
            return null;
        // If Status Of This ID Is Avtive "Convert Status To Complete", Else "Covert To An Active"
        task.status = task.status === "active" ? "complete" : "active";
        this.storageServices.saveTasks(this.tasks);
        return task;
    }
    // Deleting Task Using Task ID
    deleteTask(taskId) {
        const tasksLength = this.tasks.length;
        this.tasks = this.tasks.filter((value) => value.id !== taskId);
        if (this.tasks.length < tasksLength) {
            this.storageServices.saveTasks(this.tasks);
            return true;
        }
        return false;
    }
    // Getting Active Task
    getActiveTasks() {
        return this.tasks.filter((value) => value.status === "active");
    }
    // Getting Completed Task
    getCompletedTasks() {
        return this.tasks.filter((value) => value.status === "complete");
    }
}
//# sourceMappingURL=TaskManager.js.map