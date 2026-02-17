const express = require('express');
const router = express.Router();
const Admin = require('../models/Admin');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET || 'secret', {
        expiresIn: '30d',
    });
};

// @route   POST /api/admin/login
// @desc    Auth admin & get token
router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    const admin = await Admin.findOne({ username });

    if (admin && (await admin.matchPassword(password))) {
        res.json({
            _id: admin._id,
            username: admin.username,
            role: admin.role,
            token: generateToken(admin._id),
        });
    } else {
        res.status(401).send('Invalid username or password');
    }
});

// @route   POST /api/admin/register
// @desc    Register a new admin (Development only)
router.post('/register', async (req, res) => {
    const { username, password } = req.body;
    const adminExists = await Admin.findOne({ username });

    if (adminExists) {
        return res.status(400).send('Admin already exists');
    }

    const admin = await Admin.create({ username, password });

    if (admin) {
        res.status(201).json({
            _id: admin._id,
            username: admin.username,
            token: generateToken(admin._id),
        });
    } else {
        res.status(400).send('Invalid admin data');
    }
});

module.exports = router;
