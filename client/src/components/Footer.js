import Link from 'next/link';
import { Instagram, Phone } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="border-t border-gray-200 bg-[#E5E5E5] pt-20 pb-12">
            <div className="container mx-auto px-6 md:px-12">
                <div className="flex flex-col md:flex-row md:justify-between gap-12 mb-20">
                    <div className="max-w-xs">
                        <Link href="/" className="text-2xl font-black tracking-widest text-[#1A1A1A] uppercase mb-6 block">
                            Poster<span className="text-red-700">.</span>
                        </Link>
                        <p className="text-xs leading-relaxed text-gray-500 font-medium">
                            Premium automotive art for discerning collectors.
                            Engineered in Casablanca, shipped worldwide.
                        </p>
                    </div>

                    <div className="flex gap-16">
                        <div>
                            <h3 className="mb-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[#1A1A1A]">
                                Collections
                            </h3>
                            <ul className="space-y-4 text-xs font-medium text-gray-500">
                                <li><Link href="/shop?category=Cars" className="hover:text-[#B11226] transition-colors">Automotive</Link></li>
                                <li><Link href="/shop?category=Anime" className="hover:text-[#B11226] transition-colors">Animation</Link></li>
                                <li><Link href="/shop?category=Football" className="hover:text-[#B11226] transition-colors">Sports</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="mb-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[#1A1A1A]">
                                Connect
                            </h3>
                            <ul className="space-y-4 text-xs font-medium text-gray-500">
                                <li>
                                    <a href="#" className="flex items-center gap-2 hover:text-[#B11226] transition-colors">
                                        <Instagram className="h-4 w-4" /> Instagram
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="flex items-center gap-2 hover:text-[#B11226] transition-colors">
                                        <Phone className="h-4 w-4" /> WhatsApp
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="flex justify-between items-center border-t border-gray-300 pt-8">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                        &copy; {new Date().getFullYear()} PosterShop.
                    </p>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400 hidden md:block">
                        Designed for Excellence
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
