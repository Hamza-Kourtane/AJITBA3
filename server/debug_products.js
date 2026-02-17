const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const inspectProducts = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to DB');

        const products = await Product.find({});
        console.log(`Found ${products.length} products`);
        products.forEach(p => {
            console.log(`ID: ${p._id}, Slug: '${p.slug}', Title: ${p.title}`);
        });

        mongoose.disconnect();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

inspectProducts();
