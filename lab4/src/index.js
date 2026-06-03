const express = require('express');
const path = require('path');
const stocksRouter = require('./routes/stocks');
const stocksService = require('./services/stocksService');

const app = express();
const PORT = 3000;

stocksService.init(path.join(__dirname, 'data/stocks.json'));

app.use(express.json());

// Раздаём статику
app.use(express.static(path.join(__dirname, '..', 'public')));

// Главная страница — открывает calculator.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'calculator.html'));
});

app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

app.use('/stocks', stocksRouter);

app.use((req, res) => res.status(404).json({ error: 'Маршрут не найден' }));

app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ error: 'Внутренняя ошибка сервера' });
});

app.listen(PORT, () => console.log(`Сервер запущен по адресу http://localhost:${PORT}`));
