import type { TaskDetails } from "../types/task.types.js";

// ===========================================
// Storage Service (LocalStorage Management)
// ===========================================

// Create Class "StorageServices"
export class StorageServices {
	private readonly STORAGE_KEY = "tasks";

	// Create "loadTasks" Function
	loadTasks(): TaskDetails[] {
		try {
			// Get Tasks Form LocalStorage Using "STORAGE_KEY"
			const taskJson = localStorage.getItem(this.STORAGE_KEY);
			if (!taskJson) return [];
			// Convert Tasks Json To Object With Type "TaskDetails[]"
			const tasks: TaskDetails[] = JSON.parse(taskJson);
			return tasks;
		} catch (error) {
			console.error(`Error Loading Tasks: ${error}`);
			return [];
		}
	}
	// Create "SaveTasks" Function
	saveTasks(task: TaskDetails[]) {
		try {
			// Convert Tasks Object To Json
			const taskJson = JSON.stringify(task);
			// Saving Task In LocalStorage With "STORAGE_KEY" & Json
			localStorage.setItem(this.STORAGE_KEY, taskJson);
		} catch (error) {
			console.error(`Error Saving Tasks: ${error}`);
		}
	}
}
