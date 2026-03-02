/**
 * Base interface for all geometric shapes
 */
export interface IShape {
    /**
     * Unique identifier of the shape
     */
    readonly id: string;

    /**
     * Type of the shape
     */
    readonly type: string;

    /**
     * Calculate area of the shape
     * @returns Promise with area value
     */
    calculateArea(): Promise<number>;

    /**
     * Get shape parameters
     * @returns Object with shape parameters
     */
    getParameters(): Record<string, number>;
}