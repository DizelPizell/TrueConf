/**
 * Shape types supported by the library
 */
export type ShapeType = 'rectangle' | 'circle' | 'triangle';

/**
 * Shape parameters type
 */
export type ShapeParameters = Record<string, number>;

/**
 * Shape event types
 */
export type ShapeEventType = 
    | 'shape:created'
    | 'shape:destroyed'
    | 'shape:resized'
    | 'shape:radiusChanged'
    | 'shape:updated';

/**
 * Shape event detail interface
 */
export interface ShapeEventDetail {
    id: string;
    type?: string;
    timestamp: string;
    [key: string]: any;
}