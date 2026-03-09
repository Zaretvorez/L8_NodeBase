const fs = require('fs');
const path = require('path');

// --- Функции для работы с ФАЙЛАМИ ---

// 1. Запись в файл (Асинхронно)
const writeFile = (filePath, content) => {
    fs.writeFile(filePath, content, 'utf8', (err) => {
        if (err) throw err;
        console.log(`Файл ${filePath} успешно записан (асинхронно)`);
    });
};

// 2. Чтение из файла (Синхронно - для примера разницы)
const readFile = (filePath) => {
    try {
        const data = fs.readFileSync(filePath, 'utf8');
        return data;
    } catch (err) {
        console.error("Ошибка чтения:", err.message);
    }
};

// 3. Удаление шума (Обязательно ❗)
// Удаляет цифры и переводит всё в нижний регистр
const cleanFileNoise = (filePath) => {
    fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) throw err;
        
        // Регулярное выражение /\d+/g находит все цифры
        const cleanedData = data.replace(/\d+/g, '').toLowerCase();
        
        fs.writeFile(filePath, cleanedData, (err) => {
            if (err) throw err;
            console.log(`Шум из файла ${filePath} удален`);
        });
    });
};

// --- Функции для работы с ПАПКАМИ ---

// 4. Создание папки
const createFolder = (dirPath) => {
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath);
        console.log(`Папка ${dirPath} создана`);
    }
};

// Экспортируем функции, чтобы использовать их в других файлах
module.exports = {
    writeFile,
    readFile,
    cleanFileNoise,
    createFolder
};