const mongoose = require('mongoose');

const subcategorySchema = mongoose.Schema({
    name: { type: String, required: true },
    slug: { type: String, required: true }, // unique within category? mostly just needs to be unique enough to filter
    logo: { type: String },
});

const categorySchema = mongoose.Schema(
    {
        name: { type: String, required: true, unique: true },
        slug: { type: String, required: true, unique: true },
        image: { type: String }, // Optional main category image
        subcategories: [subcategorySchema],
    },
    {
        timestamps: true,
    }
);

const Category = mongoose.model('Category', categorySchema);

module.exports = Category;
