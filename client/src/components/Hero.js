'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ScrollHero from './ScrollHero';
import { useRef, useEffect, useState } from 'react';

const Hero = () => {
    const containerRef = useRef(null);
    const [scrollLength, setScrollLength] = useState(0);

    useEffect(() => {
        if (containerRef.current) {
            setScrollLength(containerRef.current.offsetHeight);
        }

        const handleResize = () => {
            if (containerRef.current) {
                setScrollLength(containerRef.current.offsetHeight);
            }
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        // 400vh tall container needed for the scroll animation distance
        <section ref={containerRef} className="relative h-[400vh] w-full bg-black">

            {/* Sticky viewport: Stays pinned while scrolling through the 400vh */}
            <div className="sticky top-0 h-screen w-full overflow-hidden">

                {/* Background Animation */}
                <div className="absolute inset-0 z-0">
                    <ScrollHero scrollLength={scrollLength} />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/40 z-[1]"></div>
                </div>

                {/* Content - also pinned inside the sticky container */}
                <div className="relative z-10 container mx-auto px-4 h-full flex flex-col items-center justify-center text-center">
                    {/* Badge */}
                    <div className="mb-6 animate-fade-in-up">
                        <span className="inline-block px-4 py-1 border border-white/30 rounded-full bg-white/10 backdrop-blur-sm text-[10px] font-bold uppercase tracking-[0.2em] text-white">
                            Collection 2026
                        </span>
                    </div>

                    {/* Main Heading */}
                    <h1 className="mb-6 text-5xl md:text-7xl lg:text-8xl font-bold leading-tight tracking-tight text-white drop-shadow-2xl animate-fade-in-up delay-100">
                        Your Walls <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                            Deserve More
                        </span>
                    </h1>

                    {/* Subtitle */}
                    <p className="max-w-2xl mb-10 text-sm md:text-base font-medium leading-relaxed tracking-wide text-gray-200 drop-shadow-md animate-fade-in-up delay-200">
                        From iconic supercars to legendary anime and fight night moments — <br className="hidden md:block" />
                        find the piece that speaks to you.
                    </p>

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up delay-300">
                        <Link
                            href="/shop"
                            className="group flex items-center justify-center gap-3 bg-white text-black px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] transition-all hover:bg-gray-200 hover:scale-105"
                        >
                            View Collection
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>

                        <Link
                            href="/custom-poster"
                            className="flex items-center justify-center gap-3 border border-white/50 bg-black/20 backdrop-blur-sm text-white px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] transition-all hover:bg-white hover:text-black hover:border-white hover:scale-105"
                        >
                            Custom Build
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
