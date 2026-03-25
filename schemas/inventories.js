let mongoose = require('mongoose');
let inventoriesSchema = mongoose.Schema({
    product: {
        type: mongoose.Types.ObjectId,
        ref: 'product',
        required: [true, "product id is required"],
        unique: true
    },
    stock: {
        type: Number,
        required: true,
        min: [0, "stock cannot be negative"],
        default: 0
    },
    reserved: {
        type: Number,
        required: true,
        min: [0, "reserved cannot be negative"],
        default: 0
    },
    soldCount: {
        type: Number,
        required: true,
        min: [0, "soldCount cannot be negative"],
        default: 0
    }
}, {
    timestamps: true
})

module.exports = mongoose.model('inventory', inventoriesSchema);
