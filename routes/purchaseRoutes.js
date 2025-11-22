const express = require('express');
const router = express.Router();
const {
    createPurchase,
    getPurchases,
} = require('../controllers/purchaseController');

router.route('/').post(createPurchase).get(getPurchases);

module.exports = router;
