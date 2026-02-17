const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Category = require('./models/Category');

dotenv.config();

connectDB();

const categories = [
    {
        name: 'Cars',
        slug: 'cars',
        subcategories: [
            { name: 'Lamborghini', slug: 'lamborghini', logo: '/images/cars/5bbc0b0c6da75.jpg' },
            { name: 'Porsche', slug: 'porsche', logo: '/images/cars/160-1609237_porsche-logo-transparent-porsche-logo-png-png-download.png' },
            { name: 'Audi', slug: 'audi', logo: '/images/cars/449-4493723_best-free-cars-logo-brands-png-picture-high.png' },
            { name: 'Mercedes-Benz', slug: 'mercedes-benz', logo: '/images/cars/532-5327673_daimler-mercedes-benz-logo-hd-png-download.png' },
            { name: 'BMW', slug: 'bmw', logo: '/images/cars/BMW.svg.webp' },
            { name: 'Chevrolet', slug: 'chevrolet', logo: '/images/cars/Chevrolet-logo-2560x1440-grand.png' },
            { name: 'Ferrari', slug: 'ferrari', logo: '/images/cars/ferrari-logo-png_seeklogo-53764.png' },
            { name: 'McLaren', slug: 'mclaren', logo: '/images/cars/pngimg.com - Mclaren_PNG2.png' },
            { name: 'Nissan', slug: 'nissan', logo: '/images/cars/pngimg.com - nissan_PNG77.png' },
            { name: 'Toyota', slug: 'toyota', logo: '/images/cars/Toyota_logo_(Red).svg.png' },
            { name: 'Others', slug: 'others', logo: '' }, // Placeholder or no logo for Others? User said "Appear visually like the other brands", implies it needs a card. We might handle "logo-less" in frontend or add a placeholder.
        ],
    },
    {
        name: 'Anime',
        slug: 'anime',
        subcategories: [
            { name: 'Demon Slayer', slug: 'demon-slayer', logo: '/images/anime/13-133953_demon-slayer-kimetsu-no-yaiba-logo-hd-png.png' },
            { name: 'Attack on Titan', slug: 'attack-on-titan', logo: '/images/anime/Attack-on-Titan-Logo.png' },
            { name: 'Blue Lock', slug: 'blue-lock', logo: '/images/anime/Blue-Lock-Professional-Logo-PNG.png' },
            { name: 'Hajime no Ippo', slug: 'hajime-no-ippo', logo: '/images/anime/Hajime_no_Ippo.png' },
            { name: 'Naruto', slug: 'naruto', logo: '/images/anime/Naruto_logo.svg.png' },
            { name: 'Others', slug: 'others', logo: '' },
        ],
    },
    { name: 'Football', slug: 'football', subcategories: [] },
    { name: 'UFC', slug: 'ufc', subcategories: [] },
    { name: 'Casual', slug: 'casual', subcategories: [] },
    // Frontend and Backend/Database were in the list in checking existing categories, but user explicitly said:
    // "Confirm the only main categories are: Cars, Anime, Football, UFC, Casual"
    // However, in "3️⃣ Categories Structure (Very Important)" they said:
    // "Make sure the following categories exist properly in both: Frontend, Backend / Database"
    // This is conflicting.
    // "Main categories: Cars, Anime, Football, UFC, Casual"
    // "Make sure the following categories exist properly in both: Frontend, Backend / Database"
    // I will adhere to the explicit list "Cars, Anime, Football, UFC, Casual" as the *Main* categories displayed.
    // Wait, "Make sure the following categories exist properly in both: Frontend, Backend / Database" likely means
    // "Ensure the data exists in both the Frontend display AND the Backend database".
    // AND the list under that is: "Main categories: Cars, Anime, Football, UFC, Casual".
    // So the categories ARE Cars, Anime, Football, UFC, Casual.
];

const importData = async () => {
    try {
        await Category.deleteMany(); // Clear existing categories

        await Category.insertMany(categories);

        console.log('Categories Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

importData();
