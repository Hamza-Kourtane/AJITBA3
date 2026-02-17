import Hero from '@/components/Hero';
import ProductCard from '@/components/ProductCard';
import Link from 'next/link';
import { Truck, ShieldCheck, Zap } from 'lucide-react';

async function getProducts() {
  try {
    const res = await fetch('http://localhost:5000/api/products', { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch data');
    const data = await res.json();
    return data;
  } catch (error) {
    console.error('Error loading products:', error);
    return [];
  }
}

export default async function Home() {
  const products = await getProducts();
  const bestSellers = products.filter(p => p.isBestseller).slice(0, 4);
  const latest = products.slice(0, 8); // Taking more for "Latest"

  const categories = [
    { name: 'Cars', image: '/images/primaryimg/c6edef70cdc2ab80e53af6b2a1f77b69.jpg' },
    { name: 'Anime', image: '/images/primaryimg/391f961751498fcd24d1af685039b591.jpg' },
    { name: 'Football', image: '/images/primaryimg/000ad6c2d12c4687017548919f2a94ab.jpg' },
    { name: 'UFC', image: '/images/primaryimg/f0e6b1261903adfbb33707b59a0fcd17.jpg' },
  ];

  return (
    <div className="flex flex-col gap-24 pb-24">
      <Hero />

      {/* Benefits Banner - Refined Style */}
      <section className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 gap-12 rounded-sm border-y border-gray-200 py-16 md:grid-cols-3">
          <div className="flex flex-col items-center text-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-[#1A1A1A]">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-[#1A1A1A]">Complimentary Delivery</h3>
              <p className="mt-1 text-xs text-gray-500">Secure shipping across Morocco</p>
            </div>
          </div>
          <div className="flex flex-col items-center text-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-[#1A1A1A]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-[#1A1A1A]">Museum Quality</h3>
              <p className="mt-1 text-xs text-gray-500">250gsm Cotton Paper & Wood Frames</p>
            </div>
          </div>
          <div className="flex flex-col items-center text-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-[#1A1A1A]">
              <Zap className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-[#1A1A1A]">Rapid Fulfillment</h3>
              <p className="mt-1 text-xs text-gray-500">Dispatched within 24 hours</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories - Editorial Grid */}
      <section className="container mx-auto px-6 md:px-12">
        <div className="mb-12 flex items-end justify-between border-b border-gray-200 pb-6">
          <h2 className="text-3xl font-black uppercase tracking-tighter text-[#1A1A1A]">Curated Collections</h2>
          <Link href="/shop" className="hidden text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-[#B11226] md:block">
            View Full Catalog
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {categories.map((cat, idx) => (
            <Link
              key={cat.name}
              href={`/shop?category=${cat.name}`}
              className={`group relative overflow-hidden bg-gray-100 ${idx === 0
                ? 'md:col-span-2 md:row-span-2 aspect-square md:h-full'
                : idx === 3
                  ? 'md:col-span-2 aspect-square md:aspect-[2/1]'
                  : 'aspect-square'
                }`}
            >
              <div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/0 z-10"></div>
              <img
                src={cat.image}
                alt={cat.name}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 saturate-[0.8] group-hover:saturate-100"
              />
              <div className="absolute bottom-6 left-6 z-20">
                <span className="block text-[10px] font-bold uppercase tracking-widest text-white/80 mb-1">Collection</span>
                <h3 className="text-2xl font-black text-white uppercase tracking-tighter">{cat.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="container mx-auto px-6 md:px-12">
        <div className="mb-10 flex items-center gap-4">
          <span className="h-[1px] w-8 bg-[#B11226]"></span>
          <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-[#1A1A1A]">Laboratory Best Sellers</h2>
        </div>

        {products.length === 0 ? (
          <div className="py-12 text-center border border-dashed border-gray-300 rounded-lg">
            <p className="text-sm text-gray-500">Archive Empty. Initialize database seed.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-4 md:gap-x-8 md:gap-y-12">
            {bestSellers.length > 0 ? bestSellers.map((product) => (
              <ProductCard key={product._id} product={product} />
            )) : <p className="text-sm text-gray-500">No bestselling assets identified.</p>}
          </div>
        )}
      </section>

      {/* Latest Arrivals - Marquee Style Layout */}
      <section className="bg-white py-24">
        <div className="container mx-auto px-6 md:px-12">
          <div className="mb-16 text-center">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-[#1A1A1A] mb-4">Latest Arrivals</h2>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-gray-400">Fresh from the print lab</p>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-4 md:gap-x-8 md:gap-y-12">
            {latest.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link
              href="/shop"
              className="inline-flex items-center gap-3 border-b border-[#1A1A1A] pb-1 text-sm font-bold uppercase tracking-widest text-[#1A1A1A] hover:text-[#B11226] hover:border-[#B11226] transition-colors"
            >
              Access Full Archive
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
