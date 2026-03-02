import { Rectangle, Circle, Triangle } from './src';

// Функция для генерации случайного числа в диапазоне
function randomNumber(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Функция для генерации случайного числа с плавающей точкой
function randomFloat(min: number, max: number, decimals: number = 1): number {
    const num = Math.random() * (max - min) + min;
    return Number(num.toFixed(decimals));
}

// Функция для генерации валидного треугольника
function generateValidTriangle() {
    let a, b, c;
    do {
        a = randomNumber(3, 10);
        b = randomNumber(3, 10);
        c = randomNumber(3, 10);
    } while (a + b <= c || a + c <= b || b + c <= a);
    return { a, b, c };
}

async function testLibrary() {
    console.log('1. Прямоугольник:');
    
    // Генерируем случайные размеры
    const rectWidth = randomNumber(3, 15);
    const rectHeight = randomNumber(3, 15);
    
    const rect = new Rectangle(rectWidth, rectHeight);
    console.log('Создан прямоугольник:');
    console.log(`Размеры: ${rect.getWidth()} x ${rect.getHeight()}`);
    console.log(`ID: ${rect.id}`);
    console.log(`Тип: ${rect.type}`);
    console.log(`Площадь: ${await rect.calculateArea()} кв.ед.`);
    console.log(`Периметр: ${await rect.calculatePerimeter()} ед.`);
    
    rect.addEventListener('shape:resized', (event: any) => {
        console.log('Событие resized:', event.detail);
    });
    
    const newWidth = randomNumber(5, 20);
    const newHeight = randomNumber(5, 20);
    console.log(`\n Изменяем размер на ${newWidth} x ${newHeight}:`);
    rect.resize(newWidth, newHeight);
    console.log(`После resize: ${rect.getWidth()} x ${rect.getHeight()}`);
    console.log(`Новая площадь: ${await rect.calculateArea()} кв.ед.`);
    console.log(`Новый периметр: ${await rect.calculatePerimeter()} ед.`);
    console.log();

    console.log('2. Круг');
    
    const circleRadius = randomNumber(3, 12);
    
    const circle = new Circle(circleRadius);
    console.log('Создан круг:');
    console.log(`Радиус: ${circle.getRadius()}`);
    console.log(`ID: ${circle.id}`);
    console.log(`Тип: ${circle.type}`);
    console.log(`Площадь: ${(await circle.calculateArea()).toFixed(2)} кв.ед.`);
    console.log(`Диаметр: ${circle.getDiameter()} ед.`);
    console.log(`Длина окружности: ${(await circle.calculateCircumference()).toFixed(2)} ед.`);
    
    const newRadius = randomNumber(5, 15);
    console.log(`\n Изменяем радиус на ${newRadius}:`);
    circle.setRadius(newRadius);
    console.log(`После setRadius: радиус = ${circle.getRadius()}`);
    console.log(`Новая площадь: ${(await circle.calculateArea()).toFixed(2)} кв.ед.`);
    console.log(`Новый диаметр: ${circle.getDiameter()} ед.`);
    console.log();

    console.log('3. Труегольник');
    
    const { a, b, c } = generateValidTriangle();
    
    const triangle = new Triangle(a, b, c);
    console.log('Создан треугольник:');
    console.log(`Стороны: ${triangle.getParameters().sideA}, ${triangle.getParameters().sideB}, ${triangle.getParameters().sideC}`);
    console.log(`ID: ${triangle.id}`);
    console.log(`Тип: ${triangle.type}`);
    console.log(`Периметр: ${triangle.getPerimeter()} ед.`);
    console.log(`Площадь: ${await triangle.calculateArea()} кв.ед.`);
    console.log(`Тип треугольника: ${triangle.getTriangleType()}`);
    console.log(`Валидный? ${triangle.isValidTriangle()}`);
    
    const { a: newA, b: newB, c: newC } = generateValidTriangle();
    console.log(`\n Изменяем стороны на ${newA}, ${newB}, ${newC}:`);
    triangle.updateSides(newA, newB, newC);
    console.log(`После updateSides: ${triangle.getParameters().sideA}, ${triangle.getParameters().sideB}, ${triangle.getParameters().sideC}`);
    console.log(`Новый периметр: ${triangle.getPerimeter()} ед.`);
    console.log(`Новая площадь: ${await triangle.calculateArea()} кв.ед.`);
    console.log(`Новый тип: ${triangle.getTriangleType()}`);
    console.log();

    console.log('4. Невалидный треугольник');
    
    const invalidA = randomNumber(1, 3);
    const invalidB = randomNumber(1, 3);
    const invalidC = randomNumber(8, 12);
    
    console.log(`Пытаемся создать треугольник со сторонами ${invalidA}, ${invalidB}, ${invalidC}:`);
    
    try {
        const invalidTriangle = new Triangle(invalidA, invalidB, invalidC);
        console.log('Ошибка: треугольник создался, хотя не должен был!');
    } catch (error: any) {
        console.log('Ожидаемая ошибка:', error.message);
    }
}

testLibrary().catch(console.error);