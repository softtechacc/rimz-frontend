import React from 'react';
import clsx from 'clsx';
import { Breadcrumbs } from 'shared/components/breadcrumbs';
import { Button } from 'shared/components/button';
import { Theme } from 'shared/lib/enums';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { MediaQuery } from 'shared/ui/media-query';
import Sprite from 'shared/ui/sprite';
import css from './hero.module.scss';

export const Hero: React.FC = () => {
    const [t] = useDefTranslation();

    return (
        <section className={css.root} id="hero">
            <div className="container">
                <Breadcrumbs
                    links={[
                        { name: t('breadcrumbs.home'), href: '/' },
                        { name: t('breadcrumbs.about') },
                    ]}
                />

                <div className={css.box}>
                    <MediaQuery
                        size="min.md"
                        children={
                            <div className={css.logo}>
                                <div className={css.logo_inner}>
                                    <Sprite.Default
                                        className={Theme.SVG}
                                        icon="wheel"
                                    />
                                </div>
                            </div>
                        }
                    />

                    <div className={css.content}>
                        <h1 className={clsx(css.title, Theme.TEXT_GRADIENT)}>
                            {t('aboutPage.hero.title')}
                        </h1>
                        <Button
                            className={css.catalogBtn}
                            text={t('catalog')}
                            component="a"
                            href="/catalog"
                            icon="arrow-right"
                            variant="black"
                        />
                        <p className={clsx(css.text, Theme.TEXT)}>
                            {t('aboutPage.hero.text')}
                        </p>
                    </div>

                    <MediaQuery
                        size="min.lg"
                        children={
                            <button className={css.exploreBtn}>
                                {t('aboutPage.hero.explore')}
                                <Sprite.Default icon="arrow-down" />
                            </button>
                        }
                    />
                </div>

                <img
                    className={css.image}
                    src="/img/about/hero-bg.jpg"
                    alt=""
                />
            </div>
        </section>
    );
};
