'use client';

import Image from 'next/image';

const PosterMockup = ({ src, alt, className = '' }) => {
    return (
        <div
            className={`relative w-full h-full overflow-hidden bg-[#E5E5E5] ${className}`}
            onContextMenu={(e) => e.preventDefault()} // Disable right-click
        >
            {/* Wall Texture/Background - simplified as a clean light gray for now, can add noise if needed */}
            <div className="absolute inset-0 bg-[#F0F0F0]" />

            {/* Poster Container with Perspective and Shadow */}
            <div className="relative w-full h-full flex items-center justify-center p-8 perspective-1000">
                <div
                    className="relative w-full h-full shadow-[0_20px_50px_rgba(0,0,0,0.5)] bg-black border-[16px] border-black" // Changed to border for frame so it doesn't inset content
                    style={{
                        transform: 'rotateX(2deg)', // Subtle 3D perspective
                        transformStyle: 'preserve-3d',
                    }}
                >
                    {/* The Actual Product Image */}
                    <div className="relative w-full h-full overflow-hidden select-none pointer-events-none bg-white">
                        <Image
                            src={src}
                            alt={alt}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            draggable={false}
                        />

                        {/* Watermark Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-[0.05] pointer-events-none z-10">
                            <span className="text-4xl font-bold -rotate-45 text-white">POSTER SHOP</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Plant Overlay - Bottom Right - Increased Size */}
            <div className="absolute -bottom-10 right-0 w-[60%] h-[60%] z-30 pointer-events-none select-none">
                <Image
                    src="/images/Lush green palm with soft shadows.png"
                    alt="Decorative Plant"
                    fill
                    className="object-contain object-bottom-right opacity-90"
                    draggable={false}
                />
            </div>
        </div>
    );
};

export default PosterMockup;
