import { DOMElement } from "../dom/DOMElement.js";
import type { TaskDetails } from "../types/task.types.js";

// ===========================================
// UI Render (Display Logic)
// ===========================================

// Create Class "UIRender"
export class UIRender {
	constructor(private dom: DOMElement) {
		this.dom = dom;
	}
	// Formating Date
	formatDate(dateString: string): string {
		const date = new Date(dateString);
		const options: Intl.DateTimeFormatOptions = {
			year: "numeric",
			month: "short",
			day: "numeric",
		};
		return date.toLocaleDateString("en-US", options);
	}
	// Create UI HTML Task
	createUIHTMLTask(task: TaskDetails): string {
		return `
		<div class="task priority-${task.priority}">
			<div class="task-header">
				<div class="content">
					<input type="checkbox" ${task.status === "complete" ? "checked" : ""} data-task-id=${task.id} class="task-checkbox"/>
					<div class="task-text">
						<p>${task.title}</p>
					</div>
				</div>
				<button class="delete" data-task-id="${task.id}">
					<i class="fas fa-trash"></i>
				</button>
			</div>
			<div class="task-meta">
				<span>
					<i class="fas fa-calendar"></i>
					${this.formatDate(task.dueDate)}
				</span>
				<span>
					<span class="priority-badge priority-${task.priority}">
					${task.priority.toUpperCase()}
				</span>
			</div>
		</div>
	`;
	}
	renderTasks(activeTasks: TaskDetails[], completedTasks: TaskDetails[]): void {
		// Render Active Tasks
		if (activeTasks.length === 0) {
			this.dom.activeTaskContainer.innerHTML = `<div class="empty-state">No Active Tasks Yet. Add One Above!</div>`;
		} else {
			this.dom.activeTaskContainer.innerHTML = activeTasks.map((task) => this.createUIHTMLTask(task)).join("");
		}
		// Render Completed Tasks
		if (completedTasks.length === 0) {
			this.dom.completedTaskContainer.innerHTML = `<div class="empty-state">No Completed Tasks Yet.</div>`;
		} else {
			this.dom.completedTaskContainer.innerHTML = completedTasks.map((task) => this.createUIHTMLTask(task)).join("");
		}
	}
}