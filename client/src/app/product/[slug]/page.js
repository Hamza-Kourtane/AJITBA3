'use client';

import { useState, useEffect, use } from 'react';
import Image from 'next/image';
import PosterMockup from '@/components/PosterMockup';
import { useCart } from '@/context/CartContext';
import { Minus, Plus, Check, Truck, ShieldCheck, Zap } from 'lucide-react';
import { toast } from 'react-toastify';
import Link from 'next/link';

// Detailed pricing catalog


// Detailed pricing catalog
const PRICING = {
    noFrame: {
        1: 30,
        2: 55,
        3: 75,
        4: 99,
        5: 120,
        6: 140,
        7: 160,
        8: 180,
        9: 205,
        10: 230
    },
    framed: {
        1: 89,
        2: 170,
        3: 249,
        4: 329,
        5: 399,
        6: 469,
        7: 539,
        8: 599,
        9: 679,
        10: 749
    }
};

const getPrice = (qty, isFramed) => {
    const table = isFramed ? PRICING.framed : PRICING.noFrame;
    // If quantity is in table, return exact price
    if (table[qty]) return table[qty];

    // Fallback/Extrapolation for > 10 (though prompts usually imply max 10 or linear after)
    // For now, let's use the unit price of 10 for any extra items?
    // Or just Linear? 
    // Let's stick to the prompt's table. If > 10, we'll calculate based on highest tier unit price?
    // The prompt only gives up to 10.
    // Let's assume linear scale based on the 10th item's unit price for QTY > 10.
    const maxTier = 10;
    const basePrice = table[maxTier];
    const unitPriceLast = basePrice / maxTier; // e.g. 230 / 10 = 23

    // Formula: Price for 10 + (Excess * UnitPrice)
    const excess = qty - maxTier;
    return basePrice + (excess * unitPriceLast);
};

export default function ProductPage({ params }) {
    const { slug } = use(params); // This matches the folder name [slug]
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isFramed, setIsFramed] = useState(false);
    const [qty, setQty] = useState(1);
    const { addToCart } = useCart();
    // We can show the computed price for the CURRENT selection
    const [currentPrice, setCurrentPrice] = useState(0);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                // Determine if slug is ID or Slug. The backend handles both.
                const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products/${slug}`);
                if (!res.ok) throw new Error('Product not found');
                const data = await res.json();
                setProduct(data);
                setLoading(false);
            } catch (error) {
                console.error(error);
                setLoading(false);
                toast.error("Product not found");
            }
        };
        fetchProduct();
    }, [slug]);

    useEffect(() => {
        if (product) {
            setCurrentPrice(getPrice(qty, isFramed));
        }
    }, [qty, isFramed, product]);

    const handleAddToCart = () => {
        if (!product) return;
        addToCart(product, qty, isFramed, currentPrice);
        // Toast is handled in Context usually, but we can do it here too if needed.
        // The prompt says "Show confirmation message". CartContext usually does this.
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    if (!product) return <div className="min-h-screen flex items-center justify-center">Product Not Found</div>;

    return (
        <div className="bg-white min-h-screen pb-20 pt-32"> {/* Added pt-32 */}
            {/* Breadcrumb would go here */}

            <div className="container mx-auto px-6 pb-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* Left: Image */}
                    <div className="relative aspect-[3/4] w-full bg-[#f0f0f0] flex items-center justify-center overflow-hidden rounded-sm">
                        <PosterMockup
                            src={product.image}
                            alt={product.title}
                            hasFrame={isFramed}
                            className={`transition-all duration-500`}
                        />
                    </div>

                    {/* Right: Details */}
                    <div className="flex flex-col h-full">
                        <div className="mb-2">
                            <span className="text-xs font-bold uppercase tracking-widest text-gray-500">{product.category}</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter text-[#1A1A1A] mb-6 leading-none">
                            {product.title}
                        </h1>

                        <div className="mb-8">
                            <span className="text-4xl font-bold text-[#B11226] tracking-tight">{currentPrice} dh</span>
                            {/* Unit price reference if helpful? */}
                            <span className="ml-4 text-sm text-gray-400 font-medium">
                                via {qty} item{qty > 1 && 's'} ({Math.round(currentPrice / qty)} dh/each)
                            </span>
                        </div>

                        {/* description */}
                        <div className="prose text-gray-600 mb-8 border-b border-gray-100 pb-8">
                            <p>{product.description || "Premium quality poster printed on 250gsm semi-gloss paper. Available with or without our signature matte black frame."}</p>
                        </div>

                        {/* Options */}
                        <div className="space-y-8">
                            {/* Frame Selector */}
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-[#1A1A1A] mb-3">Format</label>
                                <div className="grid grid-cols-2 gap-4">
                                    <button
                                        onClick={() => setIsFramed(false)}
                                        className={`py-4 px-6 border-2 transition-all duration-200 text-center ${!isFramed ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white' : 'border-gray-200 text-gray-500 hover:border-gray-300'}`}
                                    >
                                        <span className="block text-sm font-bold uppercase tracking-wider">Poster Only</span>
                                    </button>
                                    <button
                                        onClick={() => setIsFramed(true)}
                                        className={`py-4 px-6 border-2 transition-all duration-200 text-center ${isFramed ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white' : 'border-gray-200 text-gray-500 hover:border-gray-300'}`}
                                    >
                                        <span className="block text-sm font-bold uppercase tracking-wider">With Frame</span>
                                    </button>
                                </div>
                            </div>

                            {/* Quantity Selector */}
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-widest text-[#1A1A1A] mb-3">Quantity</label>
                                <div className="flex items-center gap-6">
                                    <div className="flex items-center border-2 border-gray-200 w-fit">
                                        <button
                                            onClick={() => setQty(Math.max(1, qty - 1))}
                                            className="w-12 h-12 flex items-center justify-center hover:bg-gray-50 transition-colors"
                                        >
                                            <Minus className="h-4 w-4" />
                                        </button>
                                        <div className="w-12 h-12 flex items-center justify-center font-bold text-lg border-x-2 border-gray-200">
                                            {qty}
                                        </div>
                                        <button
                                            onClick={() => setQty(qty + 1)}
                                            className="w-12 h-12 flex items-center justify-center hover:bg-gray-50 transition-colors"
                                        >
                                            <Plus className="h-4 w-4" />
                                        </button>
                                    </div>

                                    {/* Price Tiers Hint */}
                                    <div className="text-xs text-gray-500">
                                        <p className="mb-1"><strong>Bulk Savings:</strong></p>
                                        <ul className="grid grid-cols-2 gap-x-4 gap-y-1">
                                            <li>buy 2: Save ~10%</li>
                                            <li>buy 3: Save ~20%</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="pt-6">
                                <button
                                    onClick={handleAddToCart}
                                    className="w-full bg-[#B11226] text-white font-black uppercase tracking-widest text-lg py-5 hover:bg-red-800 transition-colors flex items-center justify-center gap-3"
                                >
                                    Add to Cart — {currentPrice} dh
                                </button>
                                <p className="mt-4 text-center text-xs text-green-600 font-bold flex items-center justify-center gap-2">
                                    <Truck className="h-4 w-4" />
                                    Free Delivery • Cash on Delivery
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
