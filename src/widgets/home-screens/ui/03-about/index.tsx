import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import clsx from 'clsx';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { TextSplitter } from 'shared/components/text-splitter';
import { useDefTranslation } from 'shared/lib/utils/translations';
import css from './about.module.scss';
import { LazyLoad } from 'shared/ui/lazy-load';

export const About: React.FC = () => {
    const rootRef = useRef<HTMLElement>(null);
    const wheelRef = useRef<HTMLImageElement>(null);

    const [t] = useDefTranslation();

    useGSAP(() => {
        let tl1: gsap.core.Timeline;
        let tl2: gsap.core.Timeline;

        const handleUpdateTL = () => {
            console.log('load')
            tl1?.scrollTrigger?.refresh();
            tl2?.scrollTrigger?.refresh();
        }

        const ctx = gsap.context(() => {
            let end = '';

            ScrollTrigger.matchMedia({
                '(min-width:768px)': function () {
                    end = 'top+=400% bottom';
                },
                '(max-width: 767px)': function () {
                    end = 'top+=240% bottom';
                },
            });

            const scrollTrigger = {
                trigger: rootRef.current,
                start: 'top top',
                end,
                scrub: true,
            };

            tl1 = gsap.timeline({
                scrollTrigger: {
                    ...scrollTrigger,
                    pin: true,
                    pinSpacing: true,
                    markers: false,
                },
            })

                .to('.about-text span', {
                    color: '#EAEAEA',
                    stagger: 0.1,
                });

            tl2 = gsap.timeline({
                scrollTrigger,
            }).to('.about-line', {
                x: 0,
            });

            if (wheelRef.current) {
                const wheelEl = wheelRef.current;
                const parentEl = wheelEl.parentElement;

                if (parentEl) {
                    const x = parentEl.offsetWidth - wheelEl.offsetWidth;

                    gsap.timeline({
                        scrollTrigger,
                    }).to(wheelEl, {
                        x,
                        rotate: 720,
                        delay: 0.05,
                    });
                }
            }

            window.addEventListener("load", handleUpdateTL);
        });

        return () => {
            ctx.revert();
            window.removeEventListener("load", handleUpdateTL);
        };
    });

    return (
        <section className={css.root} ref={rootRef} id="about">
            <div className={css.wrapper}>
                <div className="container relative z-2">
                    <div className={css.pl}>
                        <div className={css.content}>
                            <p className={css.suptitle}>
                                {/* <span>001</span> */}
                                <span>{t('homePage.about.suptitle')}</span>
                            </p>

                            <TextSplitter
                                className={clsx(css.text, 'about-text')}
                                text={t('homePage.about.text')}
                            />

                            <p className={css.small_text}>
                                {t('homePage.about.small_text')}
                            </p>
                        </div>
                    </div>
                </div>
                <div className={css.box}>
                    <div className="container">
                        <div>
                            <img
                                ref={wheelRef}
                                className={clsx('about-wheel', css.wheel)}
                                loading="lazy"
                                src="/img/icons/wheel.png"
                                alt=""
                            />
                        </div>
                    </div>
                    <div className={clsx('about-line', css.line)} />
                </div>
            </div>
        </section>
    );
};
