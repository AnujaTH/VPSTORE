const mongoose = require('mongoose');

const purchaseSchema = mongoose.Schema({
    supplier: { type: String, required: true },
    items: [{
        product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
        quantity: { type: Number, required: true },
        buyingPrice: { type: Number, required: true },
    }],
    totalAmount: { type: Number, required: true },
    date: { type: Date, default: Date.now },
}, {
    timestamps: true,
});

module.exports = mongoose.model('Purchase', purchaseSchema);
