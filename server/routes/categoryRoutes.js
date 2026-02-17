const express = require('express');
const router = express.Router();
const Category = require('../models/Category');

// @desc    Fetch all categories
// @route   GET /api/categories
// @access  Public
router.get('/', async (req, res) => {
    try {
        const categories = await Category.find({});
        res.json(categories);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// @desc    Create a category (internal/admin use)
// @route   POST /api/categories
// @access  Private (Public for now for seeding)
router.post('/', async (req, res) => {
    try {
        const { name, slug, image, subcategories } = req.body;
        const categoryExists = await Category.findOne({ name });

        if (categoryExists) {
            return res.status(400).json({ message: 'Category already exists' });
        }

        const category = await Category.create({
            name,
            slug,
            image,
            subcategories,
        });

        if (category) {
            res.status(201).json(category);
        } else {
            res.status(400).json({ message: 'Invalid category data' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
});

module.exports = router;
