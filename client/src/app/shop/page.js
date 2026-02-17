import ProductCard from '@/components/ProductCard';
import Link from 'next/link';
import Image from 'next/image';

async function getProducts() {
    try {
        const res = await fetch('http://localhost:5000/api/products', { cache: 'no-store' });
        if (!res.ok) throw new Error('Failed to fetch data');
        return res.json();
    } catch (error) {
        console.error('Error loading products:', error);
        return [];
    }
}

async function getCategories() {
    try {
        const res = await fetch('http://localhost:5000/api/categories', { cache: 'no-store' });
        if (!res.ok) throw new Error('Failed to fetch categories');
        return res.json();
    } catch (error) {
        console.error('Error loading categories:', error);
        return [];
    }
}

export default async function Shop({ searchParams }) {
    const productsData = getProducts();
    const categoriesData = getCategories();

    const [products, categories] = await Promise.all([productsData, categoriesData]);

    // Await searchParams before accessing properties
    const params = await searchParams;
    const categoryParam = params.category;
    const subcategoryParam = params.subcategory;

    // Filter Logic
    let filteredProducts = products;

    if (categoryParam) {
        filteredProducts = filteredProducts.filter(
            (p) => p.category?.toLowerCase() === categoryParam.toLowerCase()
        );
    }

    if (subcategoryParam) {
        filteredProducts = filteredProducts.filter(
            (p) => p.subcategory?.toLowerCase() === subcategoryParam.toLowerCase()
        );
    }

    // Search Filter
    const searchParam = params.search;
    if (searchParam) {
        filteredProducts = filteredProducts.filter((p) =>
            p.title?.toLowerCase().includes(searchParam.toLowerCase())
        );
    }

    // Identify current category object to get subcategories
    const currentCategory = categories.find(
        (c) => c.name.toLowerCase() === categoryParam?.toLowerCase()
    );

    const showSubcategories =
        currentCategory &&
        (currentCategory.name === 'Cars' || currentCategory.name === 'Anime') &&
        currentCategory.subcategories?.length > 0;

    // Sort subcategories to ensure "Others" is last
    const sortedSubcategories = showSubcategories
        ? [...currentCategory.subcategories].sort((a, b) => {
            if (a.name === 'Others') return 1;
            if (b.name === 'Others') return -1;
            return a.name.localeCompare(b.name);
        })
        : [];

    return (
        <div className="container mx-auto px-4 pt-32 pb-8 max-w-[1400px]">
            <h1 className="mb-8 text-4xl font-bold tracking-tight text-white text-center">
                {categoryParam ? `${categoryParam} Posters` : 'All Posters'}
            </h1>

            {/* Main Category Filter */}
            <div className="mb-12 flex flex-wrap justify-center gap-4">
                <Link
                    href="/shop"
                    className={`rounded-full border px-6 py-2 text-sm font-medium transition-all duration-300 ${!categoryParam
                        ? 'bg-white text-black border-white scale-105 shadow-md'
                        : 'border-gray-700 text-gray-400 hover:border-white hover:text-white'
                        }`}
                >
                    All
                </Link>
                {categories.map((cat) => (
                    <Link
                        key={cat._id}
                        href={`/shop?category=${cat.name}`}
                        className={`rounded-full border px-6 py-2 text-sm font-medium transition-all duration-300 ${categoryParam?.toLowerCase() === cat.name.toLowerCase()
                            ? 'bg-white text-black border-white scale-105 shadow-md'
                            : 'border-gray-700 text-gray-400 hover:border-white hover:text-white'
                            }`}
                    >
                        {cat.name}
                    </Link>
                ))}
            </div>

            {/* Subcategories (Brands/Anime Titles) Grid */}
            {showSubcategories && (
                <div className="mb-12">
                    <h2 className="text-xl font-bold text-white text-center mb-6">
                        {currentCategory.name === 'Cars' ? 'Choose Your Brand' : 'Popular Anime'}
                    </h2>
                    <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-11 gap-4 justify-center items-start">
                        {sortedSubcategories.map((sub) => {
                            const isSelected = subcategoryParam?.toLowerCase() === sub.name.toLowerCase();
                            return (
                                <Link
                                    key={sub._id}
                                    href={`/shop?category=${currentCategory.name}&subcategory=${sub.name}`}
                                    className={`group flex flex-col items-center justify-center transition-all duration-300 ${isSelected
                                        ? 'scale-110 opacity-100'
                                        : 'opacity-70 hover:opacity-100 hover:scale-110'
                                        }`}
                                >
                                    <div className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center mb-2 relative">
                                        {sub.logo ? (
                                            <Image
                                                src={sub.logo}
                                                alt={sub.name}
                                                fill
                                                className="object-contain drop-shadow-sm"
                                                sizes="(max-width: 768px) 64px, 80px"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center bg-transparent border border-gray-600 rounded-full">
                                                <span className="text-xs font-bold text-gray-400">
                                                    {sub.name.charAt(0)}
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                    <span className={`text-[10px] sm:text-xs font-medium text-center leading-tight ${isSelected ? 'text-white' : 'text-gray-400 group-hover:text-white'}`}>
                                        {sub.name}
                                    </span>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* Product Grid */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 md:gap-6">
                {filteredProducts.map((product) => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>

            {filteredProducts.length === 0 && (
                <div className="py-20 text-center">
                    <p className="text-xl text-gray-500">No products found in this category.</p>
                </div>
            )}
        </div>
    );
}
