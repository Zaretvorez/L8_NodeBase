// Функция сортирует массив строк, игнорируя лишние пробелы
const sortStrings = (arr) => {
    return arr.sort((a, b) => a.trim().localeCompare(b.trim()));
};

module.exports = { sortStrings };