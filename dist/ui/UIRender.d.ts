import { DOMElement } from "../dom/DOMElement.js";
import type { TaskDetails } from "../types/task.types.js";
export declare class UIRender {
    private dom;
    constructor(dom: DOMElement);
    formatDate(dateString: string): string;
    createUIHTMLTask(task: TaskDetails): string;
    renderTasks(activeTasks: TaskDetails[], completedTasks: TaskDetails[]): void;
}
//# sourceMappingURL=UIRender.d.ts.map