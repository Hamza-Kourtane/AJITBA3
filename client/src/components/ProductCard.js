'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { toast } from 'react-toastify';
import PosterMockup from './PosterMockup';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    const handleQuickAdd = (e) => {
        e.preventDefault();
        e.stopPropagation();
        // Default: Qty 1, No Frame (Poster Only)
        addToCart(product, 1, false);
        toast.success(`Added ${product.title} to cart`);
    };

    return (
        <div className="group block h-full">
            {/* Added relative here to contain the absolute positioned buttons if they were moved, 
                but actually the buttons are in the content div below. 
                However, user wanted them "in place". 
                The previous implementation had them in the content div, appearing on hover.
                I will enhance the z-index and ensure they are clickable.
            */}
            <div className="relative h-full overflow-hidden bg-white hover:bg-white transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(0,0,0,0.06)] border border-gray-200 flex flex-col">

                {/* Image Container - Using PosterMockup */}
                <Link href={`/product/${product.slug || product._id}`} className="block relative aspect-[3/4] w-full overflow-hidden bg-[#E5E5E5]">
                    <PosterMockup
                        src={product.image}
                        alt={product.title}
                        className="transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                </Link>

                {/* Content - Editorial Style */}
                <div className="p-6 flex flex-col flex-grow relative">
                    <div className="flex justify-between items-start gap-4 mb-auto">
                        <div>
                            <Link href={`/product/${product.slug || product._id}`}>
                                <h3 className="text-sm font-medium uppercase tracking-widest text-gray-900 group-hover:text-red-700 transition-colors">
                                    {product.title}
                                </h3>
                            </Link>
                            <p className="mt-1 text-[10px] text-gray-500 uppercase tracking-wider">
                                {product.category}
                            </p>
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-gray-300 transition-all group-hover:text-red-600 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </div>

                    <div className="mt-6 flex items-baseline gap-3 border-t border-gray-100 pt-4">
                        <span className="text-lg font-bold text-gray-900">
                            {product.priceWithoutFrame} <span className="text-[10px] font-normal text-gray-500">MAD</span>
                        </span>
                        {product.priceWithoutFrame < 100 && (
                            <span className="text-xs text-gray-400 line-through decoration-red-600/30">
                                {Math.round(product.priceWithoutFrame * 1.3)}
                            </span>
                        )}
                    </div>

                    {/* Action Buttons - Always Visible */}
                    <div className="mt-4 flex gap-2 z-20">
                        <button
                            className="w-full bg-[#1A1A1A] text-white text-xs font-bold uppercase tracking-widest py-3 hover:bg-[#B11226] transition-colors shadow-lg"
                            onClick={handleQuickAdd}
                        >
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;