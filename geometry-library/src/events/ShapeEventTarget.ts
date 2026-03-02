/**
 * Event target class for shape-related events
 * Following browser-like API pattern (EventTarget)
 */
export class ShapeEventTarget extends EventTarget {
    /**
     * Dispatch custom shape event
     * @param eventName - Name of the event
     * @param detail - Event data
     */
    protected dispatchShapeEvent(eventName: string, detail: any): void {
        const event = new CustomEvent(eventName, {
            detail,
            bubbles: true,
            cancelable: true
        });
        this.dispatchEvent(event);
    }
}