const Bill = require('../models/Bill');
const Product = require('../models/Product');
const Customer = require('../models/Customer');

// @desc    Get Sales Report
// @route   GET /api/reports/sales
const getSalesReport = async (req, res) => {
    try {
        // Simple aggregation for daily sales
        const sales = await Bill.aggregate([
            {
                $group: {
                    _id: { $dateToString: { format: "%Y-%m-%d", date: "$date" } },
                    totalSales: { $sum: "$totalAmount" },
                    cashReceived: { $sum: "$cashReceived" },
                    count: { $sum: 1 }
                }
            },
            { $sort: { _id: -1 } }
        ]);
        res.json(sales);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get Stock Report
// @route   GET /api/reports/stock
const getStockReport = async (req, res) => {
    try {
        const products = await Product.find({}).select('name unit stock minStockLevel buyingPrice sellingPrice');
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get Customer Report
// @route   GET /api/reports/customers
const getCustomerReport = async (req, res) => {
    try {
        const customers = await Customer.find({ outstandingBalance: { $gt: 0 } }).select('name phone outstandingBalance');
        res.json(customers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getSalesReport,
    getStockReport,
    getCustomerReport
};
