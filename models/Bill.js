const mongoose = require('mongoose');

const billSchema = mongoose.Schema({
    billNumber: { type: String, required: true, unique: true },
    order: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true },
    customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
    totalAmount: { type: Number, required: true },
    cashReceived: { type: Number, required: true },
    date: { type: Date, default: Date.now },
}, {
    timestamps: true,
});

module.exports = mongoose.model('Bill', billSchema);
