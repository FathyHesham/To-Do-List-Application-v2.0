// ===========================================
// Data Definition Section
// ===========================================

// Create Type Literly For Specific Values
export type Priority = "high" | "medium" | "low";
type Status = "active" | "complete";

// Main Task Interface
export interface TaskDetails {
	id: number;
	title: string;
	dueDate: string;
	priority: Priority;
	status: Status;
	createdAt: string;
}

// New Task Interface
export interface NewTask {
	title: string;
	dueDate: string;
	priority: Priority;
}
