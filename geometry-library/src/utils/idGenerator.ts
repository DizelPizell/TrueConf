/**
 * Generate unique ID for shapes
 * @returns Unique string ID
 */
export function generateId(): string {
    return `shape_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}