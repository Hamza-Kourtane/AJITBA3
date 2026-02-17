'use client';

import { useEffect, useRef, useState } from 'react';

const ScrollHero = ({ scrollLength }) => {
    const canvasRef = useRef(null);
    const [isLoaded, setIsLoaded] = useState(false);
    const totalFrames = 71;

    // Helper to generate image paths
    const getImagePath = (index) => {
        const frameNumber = (index + 1).toString().padStart(5, '0');
        return `/herosectionvediofinal/scene${frameNumber}.png`;
    };

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        const loadedImages = [];
        let framesLoaded = 0;

        // Set canvas dimensions with High DPI support
        const setCanvasDimensions = () => {
            const dpr = window.devicePixelRatio || 1;
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;
            ctx.scale(dpr, dpr);

            // Re-render current frame
            const scrollY = window.scrollY;
            const progress = Math.min(1, Math.max(0, scrollY / (scrollLength - window.innerHeight)));
            const frameIndex = Math.floor(progress * (totalFrames - 1));

            if (loadedImages[frameIndex]) {
                renderFrame(ctx, loadedImages[frameIndex]);
            } else if (loadedImages[0]) {
                renderFrame(ctx, loadedImages[0]);
            }
        };

        window.addEventListener('resize', setCanvasDimensions);
        setCanvasDimensions();

        // 1. Load the first frame immediately
        const firstImage = new Image();
        firstImage.src = getImagePath(0);
        firstImage.onload = () => {
            loadedImages[0] = firstImage;
            renderFrame(ctx, firstImage);
            setIsLoaded(true);
            loadRemainingFrames();
        };

        const loadRemainingFrames = () => {
            for (let i = 1; i < totalFrames; i++) {
                const img = new Image();
                img.src = getImagePath(i);
                img.onload = () => {
                    loadedImages[i] = img;
                    framesLoaded++;
                };
            }
        };

        // Render Function (Object-fit: Cover logic)
        const renderFrame = (context, img) => {
            if (!img) return;

            const canvas = context.canvas;
            // Logical dimensions for calculation
            const width = canvas.width / (window.devicePixelRatio || 1);
            const height = canvas.height / (window.devicePixelRatio || 1);

            const hRatio = width / img.width;
            const vRatio = height / img.height;
            const ratio = Math.max(hRatio, vRatio);

            const centerShift_x = (width - img.width * ratio) / 2;
            const centerShift_y = (height - img.height * ratio) / 2;

            context.clearRect(0, 0, width, height); // Clear logical pixel area
            context.drawImage(
                img,
                0,
                0,
                img.width,
                img.height,
                centerShift_x,
                centerShift_y,
                img.width * ratio,
                img.height * ratio
            );
        };

        // Scroll Loop
        let animationFrameId;

        const handleScroll = () => {
            // Scroll progress is based on how far we've scrolled into the total scrollLength
            // We need to know the scroll position relative to the start of the Hero section?
            // Assuming Hero is at the top of the page (scrollY = 0 starts it).
            // Total distance to scroll = scrollLength (e.g. 400vh) - viewport height (100vh) = 300vh of scrollable distance to animate.
            const maxScroll = scrollLength - window.innerHeight;
            const scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
            const frameIndex = Math.floor(scrollProgress * (totalFrames - 1));

            if (loadedImages[frameIndex]) {
                renderFrame(ctx, loadedImages[frameIndex]);
            } else if (loadedImages[0]) {
                // Fallback logic
                for (let i = frameIndex; i >= 0; i--) {
                    if (loadedImages[i]) {
                        renderFrame(ctx, loadedImages[i]);
                        break;
                    }
                }
            }

            animationFrameId = requestAnimationFrame(handleScroll);
        };

        animationFrameId = requestAnimationFrame(handleScroll);

        return () => {
            window.removeEventListener('resize', setCanvasDimensions);
            cancelAnimationFrame(animationFrameId);
        };
    }, [scrollLength]); // Re-run if scrollLength changes

    return (
        <canvas
            ref={canvasRef}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${isLoaded ? 'opacity-100' : 'opacity-0'
                }`}
            style={{ width: '100%', height: '100%' }}
        />
    );
};

export default ScrollHero;
