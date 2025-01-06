import React from 'react';
import Link from 'next/link';
import clsx from 'clsx';
import { Button } from 'shared/components/button';
import { Socials } from 'shared/components/socials';
import { INavGroupComp } from 'shared/lib/types/components';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { MediaQuery } from 'shared/ui/media-query';
import Sprite from 'shared/ui/sprite';
import css from './footer.module.scss';
import { useLocale } from 'shared/lib/hooks/use-locale';

interface Props {
    fixedTheme?: 'light' | 'black';
}

export const Footer: React.FC<Props> = ({ fixedTheme }) => {
    const [t] = useDefTranslation();
    const { getLocaleLink } = useLocale();

    const scrollTop = () => {
        document.body.scrollIntoView({ block: 'start', behavior: 'smooth' });
    };

    return (
        <footer
            className={clsx(css.footer, fixedTheme && css[fixedTheme])}
            id="footer"
        >
            <div className="container">
                <div className={css.main}>
                    <Link className={css.logo} href="/">
                        <img
                            className={css.logo_light}
                            src="/img/icons/logo-black-gradient.svg"
                            alt=""
                        />
                        <img
                            className={css.logo_dark}
                            src="/img/icons/logo.svg"
                            alt=""
                        />
                    </Link>

                    <div className={css.col}>
                        <p className={css.text}>
                            {t('footer.text')}
                        </p>
                        <Button
                            className={css.catalogBtn}
                            text={t('catalog')}
                            variant="black"
                            component="a"
                            href={getLocaleLink("/catalog")}
                            icon="arrow-right"
                        />
                    </div>

                    <nav className={css.nav}>
                        {t<INavGroupComp[]>('footer.nav', true).map((col) => (
                            <div className={css.nav_col} key={col.title}>
                                {/* <p className={css.nav_title}>{col.title}</p> */}
                                <div className={css.nav_links}>
                                    {col.links.map((link) => (
                                        <Link
                                            className={css.nav_links_item}
                                            href={link.href}
                                            key={link.name + link.name}
                                            prefetch={false}
                                        >
                                            {link.name}
                                            <Sprite.Default icon="arrow-right" />
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </nav>
                </div>

                <Socials className={css.socials} theme={fixedTheme} />

                <div className={css.btm}>
                    <div className={css.tech}>
                        <Link prefetch={false} className={css.tech_item} href="/terms#security">
                            <MediaQuery
                                size="min.md"
                                children={<>{t('footer.securityPolicy')}</>}
                                reserve={<>{t('footer.securityPolicyMob')}</>}
                            />
                        </Link>
                        <Link prefetch={false} className={css.tech_item} href="/terms#cookie">
                            {t('footer.cookiePolicy')}
                        </Link>
                        <Link prefetch={false} className={css.tech_item} href="/terms#conditions">
                            {t('footer.termsCondition')}
                        </Link>
                    </div>

                    <button className={css.scrollToTop} onClick={scrollTop}>
                        {t('footer.scrollToTop')}
                        <Sprite.Default icon="arrow-up" />
                    </button>

                    <p className={css.copyright}>{t('footer.copyright')}</p>
                </div>
            </div>
        </footer>
    );
};
