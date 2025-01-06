import React, { useRef } from 'react';
import { CustomizationView } from '../08.01-customization-view';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { Button } from 'shared/components/button';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { MediaQuery } from 'shared/ui/media-query';
import css from './customization.module.scss';
import { useLocale } from 'shared/lib/hooks/use-locale';

export const Customization: React.FC = () => {
    const rootRef = useRef<HTMLDivElement>(null);
    const [c] = useDefTranslation();
    const { getLocaleLink } = useLocale();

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
        <section className={css.root} ref={rootRef} id="customization">
            <div className="container">
                <div className={css.wrapper}>
                    <p className={css.suptitle}>
                        {c('homePage.customization.suptitle')}
                    </p>

                    <CustomizationView />

                    <div className={css.bottom}>
                        <div className={css.bottom_left}>
                            <Button
                                className={css.tryBtn}
                                text={c('buttons.tryItOut')}
                                component="a"
                                href={getLocaleLink("/customization")}
                                icon="arrow-right"
                                variant="black"
                            />

                            {/* <p className={css.workshop}> */}
                            {/* <span>001</span> */}
                            {/* <span>
                                    {c('homePage.customization.workshop')}
                                </span>
                            </p> */}

                            <h3 className={css.title}>
                                {c('homePage.customization.title')}
                            </h3>
                        </div>

                        <MediaQuery
                            size="min.md"
                            children={
                                <p className={css.label}>
                                    #
                                    {c(
                                        'homePage.customization.personalization'
                                    )}
                                </p>
                            }
                        />

                        {/* <MediaQuery
                            size="min.lg"
                            children={
                                <>
                                    <Colors
                                        className={css.colorsCar}
                                        labelIcon="/img/icons/car.svg"
                                        value="#9A9A9A"
                                        options={[
                                            '#161616',
                                            '#9A9A9A',
                                            '#110053',
                                            '#555A54',
                                            '#898699',
                                        ]}
                                    />
                                    <Colors
                                        className={css.colorsWheel}
                                        labelIcon="/img/icons/wheel-small.svg"
                                        value="#161616"
                                        options={[
                                            '#161616',
                                            '/img/temp/wheel-color-1.png',
                                            '/img/temp/wheel-color-2.png',
                                            '/img/temp/wheel-color-3.png',
                                            '/img/temp/wheel-color-4.png',
                                        ]}
                                    />
                                </>
                            }
                        /> */}
                    </div>
                </div>
            </div>
        </section>
    );
};
