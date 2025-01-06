import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { HighTechSlider } from '../09.01-high-tech-slider';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { MediaQuery } from 'shared/ui/media-query';
import css from './high-tech.module.scss';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';

export interface HighTechItem {
    media: string;
    duration?: number;
    title: string;
    subtitle: string;
    text: string;
}

export const HighTech: React.FC = () => {
    const rootRef = useRef<HTMLDivElement>(null);
    const [t] = useDefTranslation();

    useGSAP(() => {
        const ctx = gsap.context(() => {
            ScrollTrigger.create({
                trigger: rootRef.current,
                start: 'top center',
                onEnter: () => {
                    const layout = document.getElementById('home');
                    layout?.classList.remove('dark-home');
                },
                onLeaveBack: () => {
                    const layout = document.getElementById('home');
                    layout?.classList.add('dark-home');
                },
            });
        });

        return () => ctx.revert();
    });

    return (
        <section className={css.root} ref={rootRef} id="high-tech">
            <div className="container">
                <div className={css.head}>
                    <p className={css.suptitle}>
                        {/* <span>007</span> */}
                        <span>{t('homePage.highTech.suptitle')}</span>
                    </p>
                </div>

                <MediaQuery
                    size="max.lg"
                    reserve={<HighTechSlider />}
                    children={
                        <div className={css.box}>
                            <div className={css.box_left}>
                                <MediaQuery
                                    size="max.lg"
                                    children={
                                        <p className={css.text}>
                                            {t('homePage.highTech.text')}
                                        </p>
                                    }
                                />

                                <div className={css.image}>
                                    <img
                                        src="/img/home/high-tech.jpg"
                                        loading="lazy"
                                        alt=""
                                    />
                                </div>

                                <img
                                    className={css.logo}
                                    src="/img/icons/logo.svg"
                                    loading="lazy"
                                    alt=""
                                />
                            </div>
                            <ul className={css.mobileContent}>
                                {t<HighTechItem[]>(
                                    'homePage.highTech.data',
                                    true
                                ).map((item) => (
                                    <li
                                        className={css.mobileContent_item}
                                        key={item.title}
                                    >
                                        <h3 className={css.item_title}>
                                            {item.title}
                                        </h3>

                                        <p className={css.item_subtitle}>
                                            {item.subtitle}
                                        </p>

                                        <p className={css.item_text}>
                                            {item.text}
                                        </p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    }
                />
            </div>
        </section>
    );
};
