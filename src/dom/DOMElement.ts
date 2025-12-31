// ===========================================
// DOM Elements References
// ===========================================

// Create Class "DOMElement"
export class DOMElement {
	// Define Selection And DataType
	taskForm: HTMLFormElement;
	taskTileInput: HTMLInputElement;
	taskDueDateInput: HTMLInputElement;
	taskPriorityInput: HTMLSelectElement;

	// Define Containers And DataType
	activeTaskContainer: HTMLDivElement;
	completedTaskContainer: HTMLDivElement;

	// Create "getElement" Function To Get The Selector
	private getElement<T extends HTMLElement>(selector: string): T {
		const element = document.querySelector<T>(selector);
		if (!element) {
			throw new Error(`This Element "${selector}" Not Found!`);
		}
		return element;
	}

	constructor() {
		this.taskForm = this.getElement<HTMLFormElement>("#taskForm");
		this.taskTileInput = this.getElement<HTMLInputElement>("#inputText");
		this.taskDueDateInput = this.getElement<HTMLInputElement>("#taskDate");
		this.taskPriorityInput = this.getElement<HTMLSelectElement>("#taskPriority");

		this.activeTaskContainer = this.getElement<HTMLDivElement>("#activeTasks");
		this.completedTaskContainer = this.getElement<HTMLDivElement>("#completedTasks");
	}
}