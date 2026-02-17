'use client';

import Link from 'next/link';
import { ShoppingCart, Menu, X, Search } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { useCart } from '@/context/CartContext';
import { usePathname, useRouter } from 'next/navigation';
import axios from 'axios';
import Image from 'next/image';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [isHero, setIsHero] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [showResults, setShowResults] = useState(false);
    const { cartCount } = useCart();
    const pathname = usePathname();
    const router = useRouter();
    const searchRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;
            setScrolled(scrollY > 20);

            // Check if we are on the home page and within the Hero section (approx 400vh)
            if (pathname === '/') {
                const heroHeight = window.innerHeight * 3.8; // Buffer before switching
                setIsHero(scrollY < heroHeight);
            } else {
                setIsHero(false);
            }
        };

        // Initial check
        handleScroll();

        window.addEventListener('scroll', handleScroll);

        // Click outside search to close
        const handleClickOutside = (event) => {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                setShowResults(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [pathname]);

    // Live Search Effect
    useEffect(() => {
        const delayDebounceFn = setTimeout(async () => {
            if (searchQuery.trim()) {
                try {
                    const { data } = await axios.get(`http://localhost:5000/api/products?keyword=${searchQuery}`);
                    setSearchResults(data);
                    setShowResults(true);
                } catch (error) {
                    console.error('Search error:', error);
                }
            } else {
                setSearchResults([]);
                setShowResults(false);
            }
        }, 300);

        return () => clearTimeout(delayDebounceFn);
    }, [searchQuery]);

    // DynamicTextColor class
    const textColorClass = isHero && !scrolled ? 'text-white' : 'text-[#1A1A1A]';
    const navTextClass = isHero && !scrolled ? 'text-gray-300 hover:text-white' : 'text-gray-500 hover:text-[#1A1A1A]';
    const borderColorClass = isHero && !scrolled ? 'border-white/50 focus:border-white' : 'border-transparent focus:border-[#1A1A1A] group-hover:border-gray-200';
    const placeholderClass = isHero && !scrolled ? 'focus:placeholder-gray-300' : 'focus:placeholder-gray-400 group-hover:placeholder-gray-400';

    return (
        <header
            className={`fixed top-0 z-50 w-full transition-all duration-300 ${scrolled
                ? 'bg-white/80 backdrop-blur-md border-b border-gray-100 py-3'
                : 'bg-transparent py-6'
                }`}
        >
            <div className="container mx-auto flex items-center justify-between px-6 md:px-12">
                {/* Logo */}
                <Link href="/" className="relative z-50">
                    <span className={`text-xl font-black tracking-[0.2em] uppercase transition-colors duration-300 ${textColorClass}`}>
                        Poster<span className="text-red-700">.</span>
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-12">
                    {['Home', 'Shop', 'Custom Poster'].map((item) => (
                        <Link
                            key={item}
                            href={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`}
                            className={`text-[11px] font-bold uppercase tracking-[0.2em] transition-colors relative group ${navTextClass}`}
                        >
                            {item}
                            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#B11226] transition-all group-hover:w-full"></span>
                        </Link>
                    ))}
                </nav>

                {/* Actions */}
                <div className="flex items-center gap-6 relative z-50">
                    {/* Smart Search */}
                    <div className="relative font-sans text-left hidden md:block group">
                        <div className={`flex items-center transition-all duration-300 border-b ${true ? 'w-auto' : 'w-8'} ${isHero && !scrolled ? 'border-white/30' : 'border-transparent'}`}>
                            <div className="relative flex items-center" ref={searchRef}>
                                <Search className={`h-4 w-4 absolute left-0 pointer-events-none transition-colors duration-300 ${textColorClass}`} />
                                <input
                                    type="text"
                                    placeholder="Search..."
                                    className={`pl-6 py-2 bg-transparent text-sm focus:outline-none w-32 focus:w-64 transition-all duration-500 border-b placeholder-transparent peer ${borderColorClass} ${placeholderClass} ${textColorClass}`}
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    onFocus={() => {
                                        if (searchResults.length > 0) setShowResults(true);
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            if (searchQuery.trim()) {
                                                router.push(`/shop?search=${encodeURIComponent(searchQuery)}`);
                                                setShowResults(false);
                                            }
                                        }
                                    }}
                                />

                                {/* Live Search Dropdown */}
                                {showResults && searchResults.length > 0 && (
                                    <div className="absolute top-full left-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden z-[100]">
                                        <div className="max-h-[60vh] overflow-y-auto custom-scrollbar">
                                            {searchResults.map((product) => (
                                                <Link
                                                    key={product._id}
                                                    href={`/shop/${product.slug}`}
                                                    className="flex items-center gap-4 p-3 hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0"
                                                    onClick={() => setShowResults(false)}
                                                >
                                                    <div className="relative w-12 h-12 flex-shrink-0 bg-gray-100 rounded-md overflow-hidden">
                                                        <Image
                                                            src={product.image}
                                                            alt={product.title}
                                                            fill
                                                            className="object-cover"
                                                            sizes="48px"
                                                        />
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <h4 className="text-sm font-bold text-[#1A1A1A] truncate">{product.title}</h4>
                                                        <p className="text-xs text-gray-500 truncate">{product.category} &bull; {product.subcategory}</p>
                                                    </div>
                                                    <div className="text-xs font-bold text-[#B11226]">
                                                        {product.priceWithoutFrame} MAD
                                                    </div>
                                                </Link>
                                            ))}
                                            <Link
                                                href={`/shop?search=${encodeURIComponent(searchQuery)}`}
                                                className="block p-3 text-center text-xs font-bold uppercase tracking-widest text-[#B11226] bg-gray-50 hover:bg-gray-100 transition-colors"
                                                onClick={() => setShowResults(false)}
                                            >
                                                View All Results ({searchResults.length})
                                            </Link>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <Link href="/cart" className="relative group">
                        <ShoppingCart className={`h-5 w-5 transition-colors duration-300 group-hover:text-[#B11226] ${textColorClass}`} />
                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#B11226] text-[8px] font-bold text-white">
                                {cartCount}
                            </span>
                        )}
                    </Link>

                    {/* Mobile Menu Toggle */}
                    <button className={`md:hidden transition-colors duration-300 ${textColorClass}`} onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isMenuOpen && (
                <div className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-white">
                    <nav className="flex flex-col items-center gap-6 w-full px-12">
                        {['Home', 'Shop', 'Custom Poster'].map((item) => (
                            <Link
                                key={item}
                                href={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`}
                                className="text-xl font-bold uppercase tracking-widest text-[#1A1A1A] w-full text-center py-4 border-b border-gray-100 last:border-0"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {item}
                            </Link>
                        ))}
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Header;