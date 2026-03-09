async function loadUsers() {
    // Начальное состояние (как просят в задании)
    let result = { data: [], isLoading: true, error: null };
    
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) throw new Error('Не удалось загрузить данные');
        
        const users = await response.json();
        result.data = users; // Записываем данные
    } catch (err) {
        result.error = err.message; // Если ошибка
    } finally {
        result.isLoading = false; // Загрузка окончена
    }
    
    return result;
}

module.exports = { loadUsers };