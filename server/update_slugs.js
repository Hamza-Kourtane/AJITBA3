const mongoose = require('mongoose');
const Product = require('./models/Product');
const slugify = require('slugify');
require('dotenv').config();

const updateSlugs = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to DB');

        const products = await Product.find({});
        console.log(`Found ${products.length} products`);

        for (const p of products) {
            let newSlug = p.slug;
            if (!p.slug || p.slug === 'undefined' || p.slug === '') {
                newSlug = slugify(p.title, { lower: true, strict: true });
                console.log(`Updating ${p.title} -> ${newSlug}`);
                p.slug = newSlug;
                await p.save();
            }
        }

        console.log('Done updating slugs');
        mongoose.disconnect();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

updateSlugs();
