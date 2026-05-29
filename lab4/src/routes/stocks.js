const express = require('express');
const router = express.Router();
const c = require('../controllers/stocksController');

router.get('/', c.getAllStocks);
router.get('/:id', c.getStockById);
router.post('/', c.createStock);
router.patch('/:id', c.updateStock);
router.delete('/:id', c.deleteStock);

module.exports = router;
