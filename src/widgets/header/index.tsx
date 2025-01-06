import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import clsx from 'clsx';
import { Button } from 'shared/components/button';
import { getCoreConfig } from 'shared/lib/config';
import { ModalEnum } from 'shared/lib/enums';
import { useClickOutside } from 'shared/lib/hooks/use-click-outside';
import { INavComp } from 'shared/lib/types/components';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { MediaQuery } from 'shared/ui/media-query';
import { useModal } from 'shared/ui/modal';
import Sprite from 'shared/ui/sprite';
import { useCartState } from 'widgets/cart/lib';
import { HeaderSearch } from './ui';
import css from './header.module.scss';
import { MenuLocale } from 'widgets/menu/ui';

interface Props {
    theme?: 'dark' | 'light';
}

export const Header: React.FC<Props> = ({ theme = 'light' }) => {
    const [t] = useDefTranslation();
    const { openModal } = useModal();
    const [searchActive, setSearchActive] = useState(false);
    const ref = useClickOutside(() => setSearchActive(false));
    const router = useRouter();
    const { orders } = useCartState();

    const handleOpenCart = () => {
        if (orders.length > 0) {
            openModal(ModalEnum.CART);
        }
    };

    return (
        <header
            className={clsx(
                css.header,
                css[theme],
                searchActive && css.searchActive
            )}
        >
            <div className="container">
                <div className={css.wrapper}>
                    <Link className={css.logoBtn} prefetch={false} href="/">
                        <img
                            className={css.logo_light}
                            src="/img/icons/logo-black.svg"
                            alt=""
                        />
                        <img
                            className={css.logo_dark}
                            src="/img/icons/logo-white.svg"
                            alt=""
                        />
                    </Link>

                    <MediaQuery
                        size="min.md"
                        children={
                            <nav className={css.nav}>
                                {t<INavComp[]>('header.nav', true).map(
                                    (item) => (
                                        <Link
                                            className={clsx(
                                                css.nav_item,
                                                router.pathname.startsWith(
                                                    item.href
                                                ) && css._active
                                            )}
                                            href={
                                                item.href !== '#contact-us'
                                                    ? item.href
                                                    : {}
                                            }
                                            onClick={() =>
                                                item.href === '#contact-us' &&
                                                openModal(
                                                    ModalEnum.CONTACT_US_FORM
                                                )
                                            }
                                            prefetch={false}
                                            key={item.name}
                                        >
                                            {item.name}
                                        </Link>
                                    )
                                )}
                            </nav>
                        }
                    />

                    {/* <MediaQuery
                        size="min.xl"
                        children={
                            <Link
                                className={css.craftLabBtn}
                                prefetch={false}
                                href="/customization"
                            >
                                {getCoreConfig().siteName}{' '}
                                {t('header.craftLab')}
                                <img src="/img/icons/star.svg" alt="" />
                            </Link>
                        }
                    /> */}

                    <MediaQuery
                        size="min.xl"
                        children={
                            <div className={css.locale}>
                                <MenuLocale />
                            </div>
                        } 
                    />

                    <button
                        className={css.burgerBtn}
                        onClick={() => openModal(ModalEnum.MENU)}
                        id="burger-button"
                    />

                    <MediaQuery
                        size="min.sm"
                        children={
                            <button
                                className={css.searchBtn}
                                onClick={() => setSearchActive(true)}
                                data-button="search"
                            >
                                <Sprite.Default icon="search" />
                                {t('header.searchRims')}
                            </button>
                        }
                    />

                    <Button
                        className={css.cartBtn}
                        text={t('cart') + ` (${orders.length})`}
                        onClick={handleOpenCart}
                        disabled={orders.length === 0}
                    />
                </div>
            </div>
            <div className={css.search} ref={ref}>
                <div className="container">
                    <HeaderSearch onCancel={() => setSearchActive(false)} />
                </div>
            </div>
        </header>
    );
};
