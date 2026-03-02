import { BaseShape } from '../base/BaseShape';

/**
 * Circle shape implementation
 * 
 * @example
 * ```typescript
 * const circle = new Circle(5);
 * const area = await circle.calculateArea();
 * const diameter = circle.getDiameter();
 * ```
 */
export class Circle extends BaseShape {

    /**
     * Create a new circle
     * @param radius - Radius of circle (must be positive)
     * @throws {Error} if radius is invalid
     */
    constructor(
        private radius: number
    ) {
        super('circle');
        this.validatePositiveNumber(radius, 'Radius');
    }

    /**
     * Calculate area of the circle
     * @returns Promise resolving to area value
     */
    async calculateArea(): Promise<number> {
        return Math.PI * this.radius * this.radius;
    }

    /**
     * Get circle parameters
     * @returns Object containing radius
     */
    getParameters(): Record<string, number> {
        return {
            radius: this.radius
        };
    }

    /**
     * Get radius of circle
     */
    getRadius(): number {
        return this.radius;
    }

    /**
     * Calculate diameter of circle
     * @returns Diameter value
     */
    getDiameter(): number {
        return 2 * this.radius;
    }

    /**
     * Calculate circumference of circle
     * @returns Promise resolving to circumference value
     */
    async calculateCircumference(): Promise<number> {
        return 2 * Math.PI * this.radius;
    }

    /**
     * Set new radius
     * @param newRadius - New radius (must be positive)
     * @throws {Error} if radius is invalid
     */
    setRadius(newRadius: number): void {
        this.validatePositiveNumber(newRadius, 'New radius');
        
        const oldRadius = this.radius;
        this.radius = newRadius;
        
        this.dispatchShapeEvent('shape:radiusChanged', {
            id: this.id,
            oldRadius,
            newRadius,
            timestamp: new Date().toISOString()
        });
    }

    /**
     * Scale circle by factor
     * @param factor - Scale factor (must be positive)
     * @throws {Error} if factor is invalid
     */
    scale(factor: number): void {
        this.validatePositiveNumber(factor, 'Scale factor');
        this.setRadius(this.radius * factor);
    }
}