const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { protect, admin } = require('../middleware/authMiddleware');
const slugify = require('slugify');

// @route   GET /api/products
// @desc    Get all products
router.get('/', async (req, res) => {
    const keyword = req.query.keyword
        ? {
            title: {
                $regex: req.query.keyword,
                $options: 'i',
            },
        }
        : {};

    const products = await Product.find({ ...keyword });
    res.json(products);
});

// @route   GET /api/products/:idOrSlug
// @desc    Get single product by ID or Slug
router.get('/:idOrSlug', async (req, res) => {
    let product;
    // Check if it's a valid ObjectId, if so try to find by ID
    if (req.params.idOrSlug.match(/^[0-9a-fA-F]{24}$/)) {
        product = await Product.findById(req.params.idOrSlug);
    }

    // If not found by ID (or not an ID), try finding by slug
    if (!product) {
        product = await Product.findOne({ slug: req.params.idOrSlug });
    }

    if (product) {
        res.json(product);
    } else {
        res.status(404).send('Product not found');
    }
});

// @route   POST /api/products
// @desc    Create a product
// @access  Private/Admin
router.post('/', protect, admin, async (req, res) => {
    const {
        title,
        category,
        subcategory,
        image,
        priceWithoutFrame,
        priceWithFrame,
        description,
        isBestseller,
    } = req.body;

    const slug = slugify(title, { lower: true, strict: true });

    const product = new Product({
        title,
        slug,
        category,
        subcategory,
        image,
        priceWithoutFrame,
        priceWithFrame,
        description,
        isBestseller,
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
});

// @route   PUT /api/products/:id
// @desc    Update a product
// @access  Private/Admin
router.put('/:id', protect, admin, async (req, res) => {
    const {
        title,
        category,
        subcategory,
        image,
        priceWithoutFrame,
        priceWithFrame,
        description,
        isBestseller,
    } = req.body;

    const product = await Product.findById(req.params.id);

    if (product) {
        product.title = title;
        // Regenerate slug if title changed, or keep existing if not, or force update? 
        // For now let's update slug if title changes to keep them in sync
        product.slug = slugify(title, { lower: true, strict: true });
        product.category = category;
        product.subcategory = subcategory;
        product.image = image;
        product.priceWithoutFrame = priceWithoutFrame;
        product.priceWithFrame = priceWithFrame;
        product.description = description;
        product.isBestseller = isBestseller;

        const updatedProduct = await product.save();
        res.json(updatedProduct);
    } else {
        res.status(404).send('Product not found');
    }
});

// @route   DELETE /api/products/:id
// @desc    Delete a product
// @access  Private/Admin
router.delete('/:id', protect, admin, async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (product) {
        await Product.deleteOne({ _id: product._id });
        res.json({ message: 'Product removed' });
    } else {
        res.status(404).send('Product not found');
    }
});

module.exports = router;
