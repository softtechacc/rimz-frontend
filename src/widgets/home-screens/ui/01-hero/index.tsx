import React from 'react';
import { HeroSearch } from '../01.01-hero-search';
import clsx from 'clsx';
import { SliderWithProgress } from 'shared/components/@parts/slider-with-progress';
import { Button } from 'shared/components/button';
import { useLocale } from 'shared/lib/hooks/use-locale';
import { getServerPath } from 'shared/lib/utils/file-server-path';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { FilterProvider } from 'shared/providers/filter';
import { MediaQuery } from 'shared/ui/media-query';
import { useHomeCases } from 'widgets/home-screens/lib';
import css from './hero.module.scss';

export const Hero: React.FC = () => {
    const [c] = useDefTranslation();
    const cases = useHomeCases();
    const { getLocaleLink } = useLocale();

    return (
        <FilterProvider>
            <section className={css.root}>
                <div
                    className={css.wrapper}
                    style={{
                        backgroundImage: `url("/img/home/hero-bg-v2.jpg")`,
                    }}
                >
                    <div className={clsx('container', css.container)}>
                        <div className={css.content}>
                            <h1 className={css.title}>
                                {c('homePage.hero.title')}
                            </h1>

                            <p className={css.text}>
                                <img src="/img/icons/snow-star.svg" alt="" />
                                {c('homePage.hero.text')}
                            </p>

                            <div className={css.button}>
                                <Button
                                    className={css.catalogBtn}
                                    text={c('catalog')}
                                    icon="arrow-right"
                                    component="a"
                                    href={getLocaleLink('/catalog')}
                                />
                            </div>

                            <div className={css.swiper}>
                                <SliderWithProgress
                                    title={c('homePage.hero.ourCases')}
                                    images={cases
                                        .slice(1)
                                        .map((item) =>
                                            getServerPath(item.image_main.url)
                                        )}
                                />
                            </div>
                        </div>
                        <div className={css.search}>
                            <HeroSearch />
                        </div>
                    </div>
                </div>
                <div className={css.form}>
                    <div className="container">
                        <HeroSearch />
                    </div>
                </div>
            </section>
        </FilterProvider>
    );
};
