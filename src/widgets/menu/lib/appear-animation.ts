import { useCallback, useEffect, useRef } from "react";
import gsap from 'gsap';

export const useAppearAnimation = () => {
    const circleRef = useRef<HTMLSpanElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const resizeRef = useRef(true);

    const getElementsRect = useCallback(() => {
        {
            const burgerButton = document.getElementById('burger-button');
            const circleEl = circleRef.current;

            const elRect = {
                left: 0,
                top: 0,
                size: 0,
                scale: 0,
            };

            if (burgerButton && circleEl) {
                elRect.size = Math.max(
                    burgerButton.offsetWidth,
                    burgerButton.offsetHeight
                );
                const rect = burgerButton.getBoundingClientRect();
                elRect.left = rect.left + window.pageXOffset;
                elRect.top = rect.top + window.pageYOffset;
                elRect.scale =
                    (Math.max(window.innerHeight, window.innerWidth) /
                        elRect.size) *
                    3;
            }

            return elRect;
        }
    }, []);

    const onEnter = () => {
        const { left, top, scale, size } = getElementsRect();

        if (resizeRef.current) {
            gsap.set(circleRef.current, {
                left,
                top,
                width: size,
                height: size,
            });
        }

        gsap.timeline()
            .fromTo(
                circleRef.current,
                { ease: 'sine.out', scale: 0 },
                { scale, duration: 0.8 }
            )
            .fromTo(
                contentRef.current,
                { opacity: 0 },
                { opacity: 1, duration: 0.4 },
                '-=0.55'
            );
    };

    const onExit = () => {
        gsap.timeline()
            .to(contentRef.current, { opacity: 0, duration: 0.4 })
            .to(
                circleRef.current,
                { ease: 'sine.out', scale: 0, duration: 0.8 },
                '-=0.35'
            );
    };

    const onResize = () => (resizeRef.current = true);

    useEffect(() => {
        window.addEventListener('resize', onResize);
        return () => window.addEventListener('resize', onResize);
    }, []);
    
    return {
        circleRef,
        contentRef,
        onEnter,
        onExit
    };
}