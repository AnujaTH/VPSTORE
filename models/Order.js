const mongoose = require('mongoose');

const orderSchema = mongoose.Schema({
    customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
    items: [{
        product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
        quantity: { type: Number, required: true },
        price: { type: Number, required: true }, // Selling price at the time of order
    }],
    subTotal: { type: Number, required: true },
    discount: { type: Number, default: 0 },
    transportCharge: { type: Number, default: 0 },
    finalTotal: { type: Number, required: true },
    status: { type: String, enum: ['Pending', 'Completed'], default: 'Pending' },
    date: { type: Date, default: Date.now },
}, {
    timestamps: true,
});

module.exports = mongoose.model('Order', orderSchema);
