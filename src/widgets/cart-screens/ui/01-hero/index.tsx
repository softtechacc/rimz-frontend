import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import clsx from 'clsx';
import { Breadcrumbs } from 'shared/components/breadcrumbs';
import { Theme } from 'shared/lib/enums';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { useCartState } from 'widgets/cart/lib';
import css from './hero.module.scss';

export const Hero: React.FC = () => {
    const [c] = useDefTranslation();
    const router = useRouter();
    const { orders } = useCartState();

    return (
        <section className={css.root} id="hero">
            <div className="container">
                <Breadcrumbs
                    links={[
                        { name: c('breadcrumbs.home'), href: '/' },
                        { name: c('breadcrumbs.catalog'), href: '/catalog' },
                        { name: c('cartPage.page') },
                    ]}
                />
                <header className={css.header}>
                    <div className={css.header_left}>
                        <h1 className={clsx(css.header_title, Theme.TEXT)}>
                            {c('cartPage.page')}
                        </h1>
                        <p className={css.header_items}>
                            {orders.length} {c('cartPage.items')}
                        </p>
                    </div>

                    <div className={css.header_right}>
                        <Link
                            className={clsx(
                                css.header_link,
                                router.pathname === '/cart' && css.active
                            )}
                            href="/cart"
                        >
                            {c('cartPage.yourOrder')}
                        </Link>
                        <Link
                            className={clsx(
                                css.header_link,
                                router.pathname === '/cart/checkout' &&
                                    css.active
                            )}
                            href="/cart/checkout"
                        >
                            {c('cartPage.checkoutPayment')}
                        </Link>
                    </div>
                </header>
            </div>
        </section>
    );
};
