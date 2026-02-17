const mongoose = require('mongoose');

const productSchema = mongoose.Schema(
    {
        title: { type: String, required: true },
        category: { type: String, required: true },
        subcategory: { type: String, required: true },
        image: { type: String, required: true },
        slug: { type: String, unique: true },
        priceWithoutFrame: { type: Number, required: true, default: 30 },
        priceWithFrame: { type: Number, required: true, default: 89 },
        description: { type: String },
        isBestseller: { type: Boolean, default: false, required: true },
    },
    {
        timestamps: true,
    }
);

const Product = mongoose.model('Product', productSchema);

module.exports = Product;
