import { Rectangle, Circle, Triangle } from './src';

async function testLibrary() {
    console.log('1. Тестирование Rectangle:');
    const rect = new Rectangle(5, 10);
    console.log('Создан прямоугольник:', rect.getParameters());
    console.log('ID:', rect.id);
    console.log('Тип:', rect.type);
    console.log('Площадь:', await rect.calculateArea());
    console.log('Периметр:', await rect.calculatePerimeter());
    
    rect.addEventListener('shape:resized', (event: any) => {
        console.log('Событие resized:', event.detail);
    });
    
    rect.resize(8, 12);
    console.log('После resize:', rect.getParameters());
    console.log();

    console.log('2. Тестирование Circle:');
    const circle = new Circle(7);
    console.log('Создан круг:', circle.getParameters());
    console.log('ID:', circle.id);
    console.log('Тип:', circle.type);
    console.log('Площадь:', await circle.calculateArea());
    console.log('Диаметр:', circle.getDiameter());
    console.log('Длина окружности:', await circle.calculateCircumference());
    
    circle.setRadius(10);
    console.log('После setRadius(10):', circle.getParameters());
    console.log();

    console.log('3. Тестирование Triangle:');
    const triangle = new Triangle(3, 4, 5);
    console.log('Создан треугольник:', triangle.getParameters());
    console.log('ID:', triangle.id);
    console.log('Тип:', triangle.type);
    console.log('Периметр:', triangle.getPerimeter());
    console.log('Площадь:', await triangle.calculateArea());
    console.log('Тип треугольника:', triangle.getTriangleType());
    console.log('Валидный?', triangle.isValidTriangle());

    try {
        const invalidTriangle = new Triangle(1, 2, 10);
    } catch (error: any) {
        console.log('Ошибка при создании невалидного треугольника:', error.message);
    }
}

testLibrary().catch(console.error);