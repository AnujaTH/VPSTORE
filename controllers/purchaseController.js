const Purchase = require('../models/Purchase');
const Product = require('../models/Product');

// @desc    Record a new purchase
// @route   POST /api/purchases
// @access  Public
const createPurchase = async (req, res) => {
    const { supplier, items, totalAmount, date } = req.body;

    try {
        // Create purchase record
        const purchase = new Purchase({
            supplier,
            items,
            totalAmount,
            date,
        });

        const createdPurchase = await purchase.save();

        // Update stock for each product
        for (const item of items) {
            const product = await Product.findById(item.product);
            if (product) {
                product.stock += item.quantity;
                // Optionally update buying price if it changes? 
                // Requirement says "Edit product price at any time (manual changes allowed)". 
                // It doesn't explicitly say purchase updates product master price, but it's good practice or maybe optional.
                // For now, we just update stock.
                await product.save();
            }
        }

        res.status(201).json(createdPurchase);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get all purchases
// @route   GET /api/purchases
// @access  Public
const getPurchases = async (req, res) => {
    try {
        const purchases = await Purchase.find({}).populate('items.product', 'name unit');
        res.json(purchases);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createPurchase,
    getPurchases,
};
