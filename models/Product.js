const mongoose = require('mongoose');

const productSchema = mongoose.Schema({
    name: { type: String, required: true },
    unit: { type: String, required: true },
    buyingPrice: { type: Number, required: true },
    sellingPrice: { type: Number, required: true },
    stock: { type: Number, required: true, default: 0 },
    minStockLevel: { type: Number, default: 10 },
}, {
    timestamps: true,
});

module.exports = mongoose.model('Product', productSchema);
