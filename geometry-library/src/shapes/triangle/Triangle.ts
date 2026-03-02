import { BaseShape } from '../base/BaseShape';

/**
 * Triangle shape implementation
 * Supports any triangle that satisfies triangle inequality
 * 
 * @example
 * ```typescript
 * const triangle = new Triangle(3, 4, 5);
 * const area = await triangle.calculateArea();
 * const isValid = triangle.isValidTriangle();
 * ```
 */
export class Triangle extends BaseShape {

    /**
     * Create a new triangle
     * @param sideA - First side length (must be positive)
     * @param sideB - Second side length (must be positive)
     * @param sideC - Third side length (must be positive)
     * @throws {Error} if sides are invalid or violate triangle inequality
     */
    constructor(
        private sideA: number,
        private sideB: number,
        private sideC: number
    ) {
        super('triangle');
        
        this.validatePositiveNumber(sideA, 'Side A');
        this.validatePositiveNumber(sideB, 'Side B');
        this.validatePositiveNumber(sideC, 'Side C');
        
        this.validateTriangleInequality([sideA, sideB, sideC]);
    }

    /**
     * Calculate area using Heron's formula
     * @returns Promise resolving to area value
     */
    async calculateArea(): Promise<number> {
        const s = (this.sideA + this.sideB + this.sideC) / 2;
        const area = Math.sqrt(
            s * 
            (s - this.sideA) * 
            (s - this.sideB) * 
            (s - this.sideC)
        );
        
        if (isNaN(area)) {
            throw new Error('Cannot calculate area: invalid triangle dimensions');
        }
        
        return area;
    }

    /**
     * Get triangle parameters
     * @returns Object containing all three sides
     */
    getParameters(): Record<string, number> {
        return {
            sideA: this.sideA,
            sideB: this.sideB,
            sideC: this.sideC
        };
    }

    /**
     * Calculate perimeter of triangle
     * @returns Perimeter value
     */
    getPerimeter(): number {
        return this.sideA + this.sideB + this.sideC;
    }

    /**
     * Check if triangle is valid (triangle inequality theorem)
     * @returns boolean indicating if triangle is valid
     */
    isValidTriangle(): boolean {
        return (
            this.sideA + this.sideB > this.sideC &&
            this.sideA + this.sideC > this.sideB &&
            this.sideB + this.sideC > this.sideA
        );
    }

    /**
     * Get triangle type based on sides
     * @returns String describing triangle type
     */
    getTriangleType(): string {
        if (this.sideA === this.sideB && this.sideB === this.sideC) {
            return 'equilateral';
        }
        if (this.sideA === this.sideB || this.sideB === this.sideC || this.sideA === this.sideC) {
            return 'isosceles';
        }
        return 'scalene';
    }

    /**
     * Update triangle sides
     * @param newSideA - New length for side A
     * @param newSideB - New length for side B
     * @param newSideC - New length for side C
     * @throws {Error} if new sides are invalid
     */
    updateSides(newSideA: number, newSideB: number, newSideC: number): void {
        this.validatePositiveNumber(newSideA, 'New side A');
        this.validatePositiveNumber(newSideB, 'New side B');
        this.validatePositiveNumber(newSideC, 'New side C');
        this.validateTriangleInequality([newSideA, newSideB, newSideC]);
        
        const oldParameters = this.getParameters();
        
        this.sideA = newSideA;
        this.sideB = newSideB;
        this.sideC = newSideC;
        
        this.dispatchShapeEvent('shape:updated', {
            id: this.id,
            oldParameters,
            newParameters: this.getParameters(),
            timestamp: new Date().toISOString()
        });
    }
}