import { IShape } from '../../interfaces/IShape';
import { ShapeEventTarget } from '../../events/ShapeEventTarget';
import { generateId } from '../../utils/idGenerator';

/**
 * Abstract base class for all shapes
 * Implements common functionality and EventTarget pattern
 */
export abstract class BaseShape extends ShapeEventTarget implements IShape {
    public readonly id: string;
    public readonly type: string;

    constructor(type: string) { 
        super();
        this.id = generateId();
        this.type = type; 
        
        // Dispatch creation event
        this.dispatchShapeEvent('shape:created', {
            id: this.id,
            type: this.type,
            timestamp: new Date().toISOString()
        });
    }

    /**
     * Calculate area of the shape
     * @throws {Error} if calculation fails
     */
    abstract calculateArea(): Promise<number>;

    /**
     * Get shape parameters
     */
    abstract getParameters(): Record<string, number>;

    /**
     * Validate that a number is positive
     */
    protected validatePositiveNumber(value: number, parameterName: string): void {
        if (typeof value !== 'number' || isNaN(value)) {
            throw new Error(`${parameterName} must be a valid number`);
        }
        if (value <= 0) {
            throw new Error(`${parameterName} must be positive, got: ${value}`);
        }
    }

    /**
     * Validate triangle inequality theorem
     */
    protected validateTriangleInequality(sides: [number, number, number]): void {
        const [a, b, c] = sides;
        
        if (a + b <= c || a + c <= b || b + c <= a) {
            throw new Error(
                `Invalid triangle sides: ${a}, ${b}, ${c}. ` +
                `Each side must be less than the sum of the other two.`
            );
        }
    }

    /**
     * Clean up resources and dispatch destroy event
     */
    public destroy(): void {
        this.dispatchShapeEvent('shape:destroyed', {
            id: this.id,
            type: this.type,
            timestamp: new Date().toISOString()
        });
    }
}