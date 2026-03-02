import { BaseShape } from '../base/BaseShape';

/**
 * Rectangle shape implementation
 * 
 * @example
 * ```typescript
 * const rectangle = new Rectangle(5, 10);
 * const area = await rectangle.calculateArea();
 * rectangle.addEventListener('shape:resized', (event) => {
 *   console.log('Rectangle resized:', event.detail);
 * });
 * ```
 */
export class Rectangle extends BaseShape {

    /**
     * Create a new rectangle
     * @param width - Width of rectangle (must be positive)
     * @param height - Height of rectangle (must be positive)
     * @throws {Error} if dimensions are invalid
     */
    constructor(
        private width: number,
        private height: number
    ) {
        super('rectangle');  // Передаем type в базовый класс
        this.validatePositiveNumber(width, 'Width');
        this.validatePositiveNumber(height, 'Height');
    }

    /**
     * Calculate area of the rectangle
     * @returns Promise resolving to area value
     */
    async calculateArea(): Promise<number> {
        return this.width * this.height;
    }

    /**
     * Calculate perimeter of the rectangle
     * @returns Promise resolving to perimeter value
     */
    async calculatePerimeter(): Promise<number> {
        return 2 * (this.width + this.height);
    }

    /**
     * Get rectangle parameters
     * @returns Object containing width and height
     */
    getParameters(): Record<string, number> {
        return {
            width: this.width,
            height: this.height
        };
    }

    /**
     * Get width of rectangle
     */
    getWidth(): number {
        return this.width;
    }

    /**
     * Get height of rectangle
     */
    getHeight(): number {
        return this.height;
    }

    /**
     * Resize rectangle
     * @param newWidth - New width (must be positive)
     * @param newHeight - New height (must be positive)
     * @throws {Error} if new dimensions are invalid
     */
    resize(newWidth: number, newHeight: number): void {
        this.validatePositiveNumber(newWidth, 'New width');
        this.validatePositiveNumber(newHeight, 'New height');
        
        const oldParameters = this.getParameters();
        
        this.width = newWidth;
        this.height = newHeight;
        
        this.dispatchShapeEvent('shape:resized', {
            id: this.id,
            oldParameters,
            newParameters: this.getParameters(),
            timestamp: new Date().toISOString()
        });
    }

    /**
     * Scale rectangle by factor
     * @param factor - Scale factor (must be positive)
     * @throws {Error} if factor is invalid
     */
    scale(factor: number): void {
        this.validatePositiveNumber(factor, 'Scale factor');
        this.resize(this.width * factor, this.height * factor);
    }
}