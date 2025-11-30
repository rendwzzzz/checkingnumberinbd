const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Функция для получения реального IP пользователя
function getClientIp(req) {
    return req.headers['x-forwarded-for'] || 
           req.connection.remoteAddress || 
           req.socket.remoteAddress ||
           (req.connection.socket ? req.connection.socket.remoteAddress : null);
}

// Главная страница
app.get('/', (req, res) => {
    console.log('📱 Кто-то зашел на главную страницу');
    console.log('🌐 IP:', getClientIp(req));
    console.log('🕒 Время:', new Date().toISOString());
    console.log('---');
    
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Обработчик "пробива" номера
app.post('/search', (req, res) => {
    const phoneNumber = req.body.phone;
    const userIp = getClientIp(req);
    const userAgent = req.headers['user-agent'];
    
    // Логируем информацию в консоль Render
    console.log('=== 🔍 НОВЫЙ ЗАПРОС НА ПРОБИВ ===');
    console.log('🕒 Время:', new Date().toISOString());
    console.log('🌐 IP пользователя:', userIp);
    console.log('📞 Номер телефона:', phoneNumber);
    console.log('💻 User-Agent:', userAgent);
    console.log('=== ✅ КОНЕЦ ЗАПИСИ ===\n');
    
    // Имитируем обработку запроса
    setTimeout(() => {
        // Генерируем фейковые данные для реалистичности
        const fakeData = {
            success: true,
            phone: phoneNumber,
            result: {
                operator: getRandomOperator(),
                region: getRandomRegion(),
                registrationDate: getRandomDate(),
                status: "активен",
                owner: generateRandomName(),
                additionalInfo: generateFakeInfo()
            }
        };
        
        res.json(fakeData);
    }, 2000);
});

// Вспомогательные функции для генерации фейковых данных
function getRandomOperator() {
    const operators = ['МТС', 'Билайн', 'МегаФон', 'Теле2', 'Yota'];
    return operators[Math.floor(Math.random() * operators.length)];
}

function getRandomRegion() {
    const regions = ['Москва', 'Санкт-Петербург', 'Новосибирск', 'Екатеринбург', 'Казань', 'Нижний Новгород'];
    return regions[Math.floor(Math.random() * regions.length)];
}

function getRandomDate() {
    const start = new Date(2018, 0, 1);
    const end = new Date();
    return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime())).toLocaleDateString('ru-RU');
}

function generateRandomName() {
    const names = ['Иванов Иван Иванович', 'Петров Петр Петрович', 'Сидорова Анна Сергеевна', 'Кузнецов Алексей Владимирович'];
    return names[Math.floor(Math.random() * names.length)];
}

function generateFakeInfo() {
    const info = [
        'Паспортные данные проверены',
        'Нет задолженностей',
        'Аккаунты в соцсетях: найдено 3 профиля',
        'Кредитная история: положительная'
    ];
    return info[Math.floor(Math.random() * info.length)];
}

// Обработчик для всех остальных маршрутов
app.get('*', (req, res) => {
    console.log('❌ Попытка доступа к несуществующей странице:', req.url);
    console.log('🌐 IP:', getClientIp(req));
    res.status(404).send('Страница не найдена');
});

app.listen(port, () => {
    console.log(`🚀 Сервер запущен на порту ${port}`);
    console.log('📝 Готов к записи IP-адресов...');
    console.log('👉 Откройте: https://your-app-name.onrender.com');
});