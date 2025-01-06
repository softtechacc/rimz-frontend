import React from 'react';
import { useGSAP } from '@gsap/react';
import clsx from 'clsx';
import gsap from 'gsap';
import { TextSplitter } from 'shared/components/text-splitter';
import { getCoreConfig } from 'shared/lib/config';
import { Theme } from 'shared/lib/enums';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { useThemeState } from 'shared/providers/theme';
import css from './about.module.scss';

export const About: React.FC = () => {
    const theme = useThemeState();
    const [t] = useDefTranslation();

    useGSAP(() => {
        const ctx = gsap.context(() => {
            gsap.timeline({
                scrollTrigger: {
                    trigger: '.about-title',
                    start: 'top bottom',
                    end: 'top top',
                    markers: false,
                    scrub: true,
                },
            })
                .to('.about-title span', {
                    stagger: 0.05,
                    color: theme === 'dark' ? '#EAEAEA' : '#161616',
                })
                .to('.about-title u strong', {
                    scaleX: 1,
                });
        });

        return () => ctx.revert();
    }, [theme]);

    return (
        <section className={css.root} id="about">
            <div className="container">
                <div className={css.wrapper}>
                    <p className={css.suptitle}>
                        <span>{getCoreConfig().siteName}</span>
                        <span>{t('aboutPage.about.suptitle')}</span>
                    </p>

                    <TextSplitter
                        className={clsx('about-title', css.title)}
                        text={t('aboutPage.about.text')}
                        tagName="h2"
                        splitter=" "
                    />

                    <ul className={css.tags}>
                        {t<string[]>('aboutPage.about.tags', true).map((item) => (
                            <li className={css.tags_item} key={item}>
                                {item}
                            </li>
                        ))}
                    </ul>

                    <div className={css.images}>
                        <img src="/img/about/about-1.jpg" alt="" />
                        <img src="/img/about/about-2.jpg" alt="" />
                    </div>

                    <div className={css.slogan}>
                        <p className={clsx(css.slogan_title, Theme.TEXT)}>
                            {t('aboutPage.about.slogan.title')}
                        </p>

                        <p className={clsx(css.slogan_text, Theme.TEXT)}>
                            {t('aboutPage.about.slogan.text')}
                        </p>

                        <p className={clsx(css.slogan_title, Theme.TEXT)}>
                            {t('aboutPage.about.slogan.title_2')}
                        </p>

                        <p className={clsx(css.slogan_text, Theme.TEXT)}>
                            {t('aboutPage.about.slogan.text_2')}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};
