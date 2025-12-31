// ===========================================
// DOM Elements References
// ===========================================
// Create Class "DOMElement"
export class DOMElement {
    // Define Selection And DataType
    taskForm;
    taskTileInput;
    taskDueDateInput;
    taskPriorityInput;
    // Define Containers And DataType
    activeTaskContainer;
    completedTaskContainer;
    // Create "getElement" Function To Get The Selector
    getElement(selector) {
        const element = document.querySelector(selector);
        if (!element) {
            throw new Error(`This Element "${selector}" Not Found!`);
        }
        return element;
    }
    constructor() {
        this.taskForm = this.getElement("#taskForm");
        this.taskTileInput = this.getElement("#inputText");
        this.taskDueDateInput = this.getElement("#taskDate");
        this.taskPriorityInput = this.getElement("#taskPriority");
        this.activeTaskContainer = this.getElement("#activeTasks");
        this.completedTaskContainer = this.getElement("#completedTasks");
    }
}
//# sourceMappingURL=DOMElement.js.map