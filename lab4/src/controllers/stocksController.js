const stocksService = require('../services/stocksService');

const getAllStocks = (req, res) => {
    const { title, text } = req.query;
    res.json(stocksService.findAll(title, text));
};

const getStockById = (req, res) => {
    const stock = stocksService.findOne(parseInt(req.params.id));
    if (!stock) return res.status(404).json({ error: 'Карточка не найдена' });
    res.json(stock);
};

const createStock = (req, res) => {
    const { src, title, text } = req.body;
    if (!src || !title || !text) return res.status(400).json({ error: 'Не все поля заполнены' });
    res.status(201).json(stocksService.create({ src, title, text }));
};

const updateStock = (req, res) => {
    const updated = stocksService.update(parseInt(req.params.id), req.body);
    if (!updated) return res.status(404).json({ error: 'Карточка не найдена' });
    res.json(updated);
};

const deleteStock = (req, res) => {
    const success = stocksService.remove(parseInt(req.params.id));
    if (!success) return res.status(404).json({ error: 'Карточка не найдена' });
    res.status(204).send();
};

module.exports = { getAllStocks, getStockById, createStock, updateStock, deleteStock };
