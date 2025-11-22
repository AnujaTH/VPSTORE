const Bill = require('../models/Bill');
const Order = require('../models/Order');
const Product = require('../models/Product');
const Customer = require('../models/Customer');

// @desc    Generate a new bill
// @route   POST /api/bills
// @access  Public
const createBill = async (req, res) => {
    const { orderId, cashReceived, date } = req.body;

    try {
        const order = await Order.findById(orderId).populate('items.product');
        if (!order) {
            res.status(404);
            throw new Error('Order not found');
        }

        if (order.status === 'Completed') {
            res.status(400);
            throw new Error('Order already billed/completed');
        }

        // Check stock availability first
        for (const item of order.items) {
            if (item.product.stock < item.quantity) {
                res.status(400);
                throw new Error(`Insufficient stock for product: ${item.product.name}`);
            }
        }

        // Generate Bill Number (Simple sequential or timestamp based for now, or find max)
        // For production, better to use a counter collection. 
        // Here we'll use a simple count + 1 logic or timestamp for simplicity in this iteration, 
        // but requirement says "unique sequential".
        const count = await Bill.countDocuments();
        const billNumber = `INV-${String(count + 1).padStart(5, '0')}`;

        const bill = new Bill({
            billNumber,
            order: orderId,
            customer: order.customer,
            totalAmount: order.finalTotal,
            cashReceived,
            date: date || Date.now(),
        });

        const createdBill = await bill.save();

        // 1. Update Stock
        for (const item of order.items) {
            const product = await Product.findById(item.product._id);
            product.stock -= item.quantity;
            await product.save();
        }

        // 2. Update Customer Balance
        // If cashReceived < totalAmount, the difference is added to outstanding
        const balanceChange = order.finalTotal - cashReceived;
        if (balanceChange > 0) {
            const customer = await Customer.findById(order.customer);
            customer.outstandingBalance += balanceChange;
            await customer.save();
        }

        // 3. Mark Order as Completed
        order.status = 'Completed';
        await order.save();

        res.status(201).json(createdBill);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get all bills
// @route   GET /api/bills
// @access  Public
const getBills = async (req, res) => {
    try {
        const bills = await Bill.find({})
            .populate('customer', 'name')
            .populate({
                path: 'order',
                populate: { path: 'items.product', select: 'name unit' }
            })
            .sort({ date: -1 });
        res.json(bills);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createBill,
    getBills,
};
