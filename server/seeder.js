const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const Admin = require('./models/Admin');
const Category = require('./models/Category');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const categories = [
    {
        name: 'Cars',
        slug: 'cars',
        image: '/images/primaryimg/c6edef70cdc2ab80e53af6b2a1f77b69.jpg',
        subcategories: [
            { name: 'Porsche', slug: 'porsche', logo: '/images/cars/160-1609237_porsche-logo-transparent-porsche-logo-png-png-download.png' },
            { name: 'BMW', slug: 'bmw', logo: '/images/cars/BMW.svg.webp' },
            { name: 'Mercedes', slug: 'mercedes', logo: '/images/cars/532-5327673_daimler-mercedes-benz-logo-hd-png-download.png' },
            { name: 'Ferrari', slug: 'ferrari', logo: '/images/cars/ferrari-logo-png_seeklogo-53764.png' },
            { name: 'Audi', slug: 'audi', logo: '/images/cars/449-4493723_best-free-cars-logo-brands-png-picture-high.png' },
            { name: 'Lamborghini', slug: 'lamborghini', logo: '/images/cars/5bbc0b0c6da75.jpg' },
            { name: 'McLaren', slug: 'mclaren', logo: '/images/cars/pngimg.com - Mclaren_PNG2.png' },
            { name: 'Nissan', slug: 'nissan', logo: '/images/cars/pngimg.com - nissan_PNG77.png' },
            { name: 'Others', slug: 'others' }
        ]
    },
    {
        name: 'Anime',
        slug: 'anime',
        image: '/images/primaryimg/391f961751498fcd24d1af685039b591.jpg',
        subcategories: [
            { name: 'Naruto', slug: 'naruto', logo: '/images/anime/Naruto_logo.svg.png' },
            { name: 'Dragon Ball', slug: 'dragon-ball', logo: '/images/anime/Dragon_Ball_Z_Logo_A.png' },
            { name: 'Attack on Titan', slug: 'attack-on-titan', logo: '/images/anime/Attack-on-Titan-Logo.png' },
            { name: 'Demon Slayer', slug: 'demon-slayer', logo: '/images/anime/Demon-Slayer-Logo.png' },
            { name: 'Haikyuu', slug: 'haikyuu', logo: '/images/anime/Haikyuu-Logo.png' },
            { name: 'Blue Lock', slug: 'blue-lock', logo: '/images/anime/Blue-Lock-Professional-Logo-PNG.png' },
            { name: 'Hajime no Ippo', slug: 'hajime-no-ippo', logo: '/images/anime/Hajime_no_Ippo.png' },
            { name: 'Others', slug: 'others' }
        ]
    },
    {
        name: 'Football',
        slug: 'football',
        image: '/images/primaryimg/000ad6c2d12c4687017548919f2a94ab.jpg',
        subcategories: [
            { name: 'Players', slug: 'players' },
            { name: 'Teams', slug: 'teams' }
        ]
    },
    {
        name: 'UFC',
        slug: 'ufc',
        image: '/images/primaryimg/f0e6b1261903adfbb33707b59a0fcd17.jpg',
        subcategories: [
            { name: 'Fighters', slug: 'fighters' }
        ]
    }
];

const products = [
    {
        title: 'Porsche 911 GT3 RS',
        category: 'Cars',
        subcategory: 'Porsche',
        image: 'https://images.unsplash.com/photo-1614026480418-bd11fdb9fa06?auto=format&fit=crop&q=80',
        priceWithoutFrame: 30,
        priceWithFrame: 89,
        isBestseller: true,
    },
    {
        title: 'BMW M4 Competition',
        category: 'Cars',
        subcategory: 'BMW',
        image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80',
        priceWithoutFrame: 30,
        priceWithFrame: 89,
        isBestseller: true,
    },
    {
        title: 'Naruto Uzumaki',
        category: 'Anime',
        subcategory: 'Naruto',
        image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&q=80',
        priceWithoutFrame: 30,
        priceWithFrame: 89,
        isBestseller: true,
    },
    {
        title: 'Lionel Messi',
        category: 'Football',
        subcategory: 'Players',
        image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&q=80',
        priceWithoutFrame: 30,
        priceWithFrame: 89,
        isBestseller: false,
    },
    {
        title: 'Conor McGregor',
        category: 'UFC',
        subcategory: 'Fighters',
        image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&q=80',
        priceWithoutFrame: 30,
        priceWithFrame: 89,
        isBestseller: false,
    },
];

const slugify = require('slugify');

// ... (existing imports)

// ... (existing products array)

const importData = async () => {
    try {
        await Product.deleteMany();
        await Admin.deleteMany();
        await Category.deleteMany();

        await Category.insertMany(categories);

        const productsWithSlugs = products.map(product => ({
            ...product,
            slug: slugify(product.title, { lower: true, strict: true })
        }));

        await Product.insertMany(productsWithSlugs);

        // Create default admin
        const admin = new Admin({
            username: 'admin',
            password: 'StrongPassword#2026',
            role: 'admin'
        });
        await admin.save();

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    // Destroy data
} else {
    importData();
}
