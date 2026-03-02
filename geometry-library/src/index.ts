/**
 * Geometry Library
 * A TypeScript library for working with geometric shapes
 * Following browser-like API patterns
 * 
 * @packageDocumentation
 * @module geometry-library
 */

// Export shapes
export { Rectangle } from './shapes/rectangle/Rectangle';
export { Triangle } from './shapes/triangle/Triangle';
export { Circle } from './shapes/circle/Circle';

// Export interfaces
export { IShape } from './interfaces/IShape';

// Export base classes (for extension)
export { BaseShape } from './shapes/base/BaseShape';
export { ShapeEventTarget } from './events/ShapeEventTarget';

// Export types
export type { 
    ShapeType, 
    ShapeParameters, 
    ShapeEventType,
    ShapeEventDetail 
} from './types/shape.types';