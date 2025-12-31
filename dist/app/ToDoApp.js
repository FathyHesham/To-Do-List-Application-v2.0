import { DOMElement } from "../dom/DOMElement.js";
import { TaskManager } from "../core/TaskManager.js";
import { UIRender } from "../ui/UIRender.js";
import { StorageServices } from "../services/StorageService.js";
// ============================================
// App Controller (Main Logic)
// ============================================
// Create Class "ToDoApp"
export class ToDoApp {
    dom = new DOMElement();
    storageService = new StorageServices();
    taskManager = new TaskManager(this.storageService);
    render = new UIRender(this.dom);
    constructor() {
        // bind handlers so 'this' refers to the instance when used as event callbacks
        this.handleFormSubmit = this.handleFormSubmit.bind(this);
        this.handleTaskClick = this.handleTaskClick.bind(this);
        this.initEventListeners();
        this.renderer();
    }
    // Initialize All Event Listensers
    initEventListeners() {
        this.dom.taskForm.addEventListener("submit", this.handleFormSubmit);
        this.dom.activeTaskContainer.addEventListener("click", this.handleTaskClick);
        this.dom.completedTaskContainer.addEventListener("click", this.handleTaskClick);
    }
    // Handle Submit Button In Form
    handleFormSubmit(event) {
        event.preventDefault();
        const formData = {
            title: this.dom.taskTileInput.value.trim(),
            dueDate: this.dom.taskDueDateInput.value,
            priority: this.dom.taskPriorityInput.value,
        };
        if (!formData.title || !formData.dueDate || !formData.priority) {
            alert("Please Fill All Fields!");
            return;
        }
        this.taskManager.addTask(formData);
        this.dom.taskForm.reset();
        alert("✅ Task added successfully!");
        this.renderer();
    }
    // Handle Task Button [Checkbox - Delete]
    handleTaskClick(event) {
        const target = event.target;
        // Handling Checkbox Toggle (Status Change)
        if (target.classList.contains("task-checkbox")) {
            const taskId = Number(target.getAttribute("data-task-id"));
            this.taskManager.updateStatusTask(taskId);
            this.renderer();
        }
        const deleteButton = target.closest(".delete");
        // Handling Delete Button
        if (deleteButton) {
            const taskId = Number(deleteButton.getAttribute("data-task-id"));
            if (confirm("Are You Sure You Want To Delete This Task?")) {
                this.taskManager.deleteTask(taskId);
                alert("✅ Task deleted!");
                this.renderer();
            }
        }
    }
    renderer() {
        // Render This Task In UI
        const activeTask = this.taskManager.getActiveTasks();
        const completedTasks = this.taskManager.getCompletedTasks();
        this.render.renderTasks(activeTask, completedTasks);
    }
}
//# sourceMappingURL=ToDoApp.js.map