const express = require('express');
const router = express.Router();
const {
    getSalesReport,
    getStockReport,
    getCustomerReport
} = require('../controllers/reportController');

router.get('/sales', getSalesReport);
router.get('/stock', getStockReport);
router.get('/customers', getCustomerReport);

module.exports = router;
