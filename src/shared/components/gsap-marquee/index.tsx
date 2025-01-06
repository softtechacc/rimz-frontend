import React, { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import clsx from 'clsx';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import css from './gsap-marquee.module.scss';

interface Props {
    children: React.ReactNode;
    className?: string;
    duration?: number;
    direction?: 'to-left' | 'to-right' | 'to-up' | 'to-down';
    hoverSlow?: boolean;
}

export const GsapMarquee: React.FC<Props> = ({
    children,
    className,
    duration = 3,
    hoverSlow,
    direction = 'to-right',
}) => {
    const [isHover, setHover] = useState(false);
    const rootRef = useRef<HTMLDivElement>(null);

    let gsapRef = useRef<{
        tween: gsap.core.Tween;
        master: gsap.core.Timeline;
    }>();

    useGSAP(() => {
        const items = rootRef.current
            ? Array.from(rootRef.current.querySelectorAll('.gsap-marquee-item'))
            : [];

        const ctx = gsap.context(() => {
            const marquee = gsap.to(items, {
                x: direction === "to-left" ? "-100%" : 0,
                y: direction === "to-up" ? "-100%" : 0,
                ease: 'linear',
                duration,
                repeat: -1,
            });

            // let master = gsap.timeline().add(marquee);

            // let tween = gsap.to(master, {
            //     duration: 0.5,
            //     timeScale: 1,
            //     paused: true,
            // });

            // gsapRef.current = { master, tween };

            // const clamp = gsap.utils.clamp(1, 6);

            // ScrollTrigger.create({
            //     trigger: rootRef.current,
            //     start: 'top bottom',
            //     end: 'bottom top',
            //     markers: false,
            //     onUpdate(self) {
            //         master.timeScale(clamp(Math.abs(self.getVelocity() / 300)));
            //         tween.invalidate().restart();
            //     },
            // });
        });

        return () => ctx.revert();
    });

    useEffect(() => {
        if (gsapRef.current && hoverSlow) {
            gsapRef.current.master.timeScale(isHover ? 0.4 : 1);
        }
    }, [isHover]);

    return (
        <div
            className={clsx(
                css.root,
                css['root_' + direction],
                className,
                'gsap-marquee'
            )}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            ref={rootRef}
        >
            <div className={css.wrapper}>
                <div className={clsx(css.marquee_item, 'gsap-marquee-item')}>
                    {children}
                </div>
                <div className={clsx(css.marquee_item, 'gsap-marquee-item')}>
                    {children}
                </div>
            </div>
        </div>
    );
};
