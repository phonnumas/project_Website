import { useRef, useEffect } from 'react';

export default function AutoScrollGallery({ children, className = "horizontal-scroll-gallery" }: { children: React.ReactNode, className?: string }) {
    const galleryRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const currentRef = galleryRef.current;
        if (!currentRef) return;

        let animationId: number;
        let isPaused = false;
        let isUserInteracting = false;
        let resumeTimeout: ReturnType<typeof setTimeout>;
        let direction = 1;
        let exactScrollLeft = currentRef.scrollLeft;

        const handleInteractionStart = () => {
            isUserInteracting = true;
            clearTimeout(resumeTimeout);
        };

        const handleInteractionEnd = () => {
            clearTimeout(resumeTimeout);
            resumeTimeout = setTimeout(() => {
                isUserInteracting = false;
            }, 1000);
        };

        const scroll = () => {
            if (currentRef) {
                // Don't scroll if there's no overflow (e.g., on desktop grid view)
                if (currentRef.scrollWidth <= currentRef.clientWidth) {
                    animationId = requestAnimationFrame(scroll);
                    return;
                }

                // Detect manual scroll (including momentum)
                if (Math.abs(currentRef.scrollLeft - exactScrollLeft) > 1.5) {
                    exactScrollLeft = currentRef.scrollLeft;
                    handleInteractionStart();
                    handleInteractionEnd();
                }

                if (!isPaused && !isUserInteracting) {
                    exactScrollLeft += 0.4 * direction;
                    currentRef.scrollLeft = exactScrollLeft;

                    if (direction === 1 && currentRef.scrollLeft >= currentRef.scrollWidth - currentRef.clientWidth - 1) {
                        direction = -1;
                        exactScrollLeft = currentRef.scrollLeft;
                    } else if (direction === -1 && currentRef.scrollLeft <= 0) {
                        direction = 1;
                        exactScrollLeft = 0;
                    }
                } else {
                    exactScrollLeft = currentRef.scrollLeft;
                }
            }
            animationId = requestAnimationFrame(scroll);
        };

        animationId = requestAnimationFrame(scroll);

        const handleMouseEnter = () => { if (window.matchMedia('(hover: hover)').matches) isPaused = true; };
        const handleMouseLeave = () => { if (window.matchMedia('(hover: hover)').matches) isPaused = false; };

        currentRef.addEventListener('mouseenter', handleMouseEnter);
        currentRef.addEventListener('mouseleave', handleMouseLeave);
        currentRef.addEventListener('touchstart', handleInteractionStart, { passive: true });
        currentRef.addEventListener('touchend', handleInteractionEnd);

        const handleWheel = (e: WheelEvent) => {
            if (currentRef.contains(e.target as Node)) {
                e.preventDefault();
                exactScrollLeft += e.deltaY;
                currentRef.scrollLeft = exactScrollLeft;
                exactScrollLeft = currentRef.scrollLeft;
                handleInteractionStart();
                handleInteractionEnd();
            }
        };
        currentRef.addEventListener('wheel', handleWheel, { passive: false });

        return () => {
            cancelAnimationFrame(animationId);
            clearTimeout(resumeTimeout);
            currentRef.removeEventListener('mouseenter', handleMouseEnter);
            currentRef.removeEventListener('mouseleave', handleMouseLeave);
            currentRef.removeEventListener('touchstart', handleInteractionStart);
            currentRef.removeEventListener('touchend', handleInteractionEnd);
            currentRef.removeEventListener('wheel', handleWheel);
        };
    }, []);

    return (
        <div className={className} ref={galleryRef}>
            {children}
        </div>
    );
}
