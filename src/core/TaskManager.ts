import type { TaskDetails, NewTask } from "../types/task.types.js";
import { StorageServices } from "../services/StorageService.js";

// ===========================================
// Tasks Manager (Business Logic)
// ===========================================

// Create Class "TaskManager"
export class TaskManager {
	private tasks: TaskDetails[] = [];

	constructor(private storageServices: StorageServices) {
		this.storageServices = storageServices;
		// Load tasks from storage into the manager's tasks array
		this.tasks = this.storageServices.loadTasks();
	}

	addTask(newData: NewTask): TaskDetails {
		// Create New Object From "NewTask" With "TaskDetails"
		const newTask: TaskDetails = {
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
	updateStatusTask(taskId: number): TaskDetails | null {
		// Find The Task ID
		const task = this.tasks.find((value) => value.id === taskId);
		if (!task) return null;
		// If Status Of This ID Is Avtive "Convert Status To Complete", Else "Covert To An Active"
		task.status = task.status === "active" ? "complete" : "active";
		this.storageServices.saveTasks(this.tasks);
		return task;
	}
	// Deleting Task Using Task ID
	deleteTask(taskId: number): boolean {
		const tasksLength = this.tasks.length;
		this.tasks = this.tasks.filter((value) => value.id !== taskId);
		if (this.tasks.length < tasksLength) {
			this.storageServices.saveTasks(this.tasks);
			return true;
		}
		return false;
	}
	// Getting Active Task
	getActiveTasks(): TaskDetails[] {
		return this.tasks.filter((value) => value.status === "active");
	}
	// Getting Completed Task
	getCompletedTasks(): TaskDetails[] {
		return this.tasks.filter((value) => value.status === "complete");
	}
}