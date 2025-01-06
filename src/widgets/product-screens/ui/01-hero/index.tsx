import React, { useEffect, useMemo } from 'react';
import { useRouter } from 'next/router';
import { HeroParameters } from '../01.01-hero-parameters';
import { HeroDiameters } from '../01.02-hero-diameters';
import { HeroPalette } from '../01.03-hero-palette';
import clsx from 'clsx';
import { useAvailableOptions, useProduct, useServices } from 'entities/product';
import { ProductServices } from 'entities/product/ui/product-services';
import { Breadcrumbs } from 'shared/components/breadcrumbs';
import { Button } from 'shared/components/button';
import { Carousel } from 'shared/components/carousel';
import { Counter } from 'shared/components/counter';
import { getCoreConfig } from 'shared/lib/config';
import { ModalEnum, Theme } from 'shared/lib/enums';
import { getServerPath } from 'shared/lib/utils/file-server-path';
import { useDefTranslation } from 'shared/lib/utils/translations';
import {
    FilterHelper,
    useFilterActions,
    useFilterState,
} from 'shared/providers/filter/context';
import { MediaQuery } from 'shared/ui/media-query';
import { useModal } from 'shared/ui/modal';
import { useCartService, useCartState } from 'widgets/cart/lib';
import { useRimInCart, useRimUpdate } from 'widgets/product-screens/lib';
import css from './hero.module.scss';

export const Hero: React.FC = () => {
    const { setFieldValue, validate } = useFilterActions();
    const filterState = useFilterState();
    const [c] = useDefTranslation();
    const product = useProduct();
    const services = useServices();
    const { openModal } = useModal();
    const cartProduct = useRimInCart();
    const { cart } = useCartState();
    const { removeOrder, addOrder } = useCartService();
    const { locale = 'en' } = useRouter();
    const options = useAvailableOptions();

    const handleOpenForm = () => {
        openModal(ModalEnum.CONTACT_US_FORM)
    };

    // Check if product in cart and update filters for it
    useRimUpdate();

    // Get price & current diameter
    const diameterData = useMemo(() => {
        return (
            options.diameters.find(
                (diameter) => filterState.diameter === diameter.id
            ) || {
                r: 0,
                price: 0,
            }
        );
    }, [product, filterState.diameter]);

    // Get available
    // const isAvailable = useMemo(() => {
    //     return product.diameters.reduce((acc, item) => acc + item.count, 0) > 0;
    // }, [product, filterState.diameter]);

    // Gallery
    const gallery = useMemo(() => {
        return product.gallery.map((img) => getServerPath(img.url));
    }, [product]);

    // Add or Remove product
    const handleAddCart = async () => {
        if (validate()) {
            if (cartProduct) {
                await removeOrder(cartProduct.id);
                return;
            }
            if (cart.data) {
                const entity = FilterHelper.createRimEntity(
                    product,
                    filterState,
                    cart.data.id
                );
                await addOrder(entity);
                openModal(ModalEnum.CART);
            }
        }
    };

    // Contact Us
    const ContactUs = useMemo(
        () => (
            <p className={css.contactUs}>
                {c('productPage.contactText')}{' '}
                <a onClick={handleOpenForm}>{c('productPage.contactUs')}</a>
            </p>
        ),
        []
    );

    return (
        <section className={css.root} id="hero">
            <div className="container">
                <Breadcrumbs
                    links={[
                        { name: c('breadcrumbs.home'), href: '/' },
                        { name: c('breadcrumbs.catalog'), href: '/catalog' },
                        { name: product.model },
                    ]}
                />

                <div className={css.wrapper}>
                    <div className={css.wrapper_left}>
                        <div className={css.sticky}>
                            <Carousel 
                                className={css.carousel} 
                                images={gallery} 
                                hoverText={c('galleryInfo')}
                                lightbox
                            />
                            <p className={css.carousel_text}>
                                {c('galleryInfo')}
                            </p>
                        </div>
                    </div>
                    <div className={css.wrapper_right}>
                        <p className={css.suptitle}>
                            {c('productPage.description')}
                        </p>

                        <p className={css.description_content}>
                            {c('productPage.description_content')}
                        </p>

                        <h1 className={clsx(css.title, Theme.TEXT)}>
                            {product.model}
                            <span>{c('productPage.available')}</span>
                        </h1>

                        {filterState.mark && (
                            <p className={css.text}>
                                {filterState.mark.description?.[locale]}
                            </p>
                        )}

                        <div className={css.block}>
                            <div className={css.row}>
                                <div className={css.price}>
                                    <p
                                        className={clsx(
                                            css.price_value,
                                            Theme.TEXT
                                        )}
                                    >
                                        {getCoreConfig().currency}
                                        {(
                                            diameterData.price +
                                            product.basePrice
                                        ).toFixed(2)}
                                    </p>
                                    <p className={css.price_text}>
                                        {c('priceNumbers', true)[1]}
                                    </p>
                                </div>
                                <MediaQuery
                                    size="min.xl"
                                    children={ContactUs}
                                />
                                <Counter
                                    className={css.counter}
                                    value={filterState.count_wheels}
                                    onChange={(value) =>
                                        setFieldValue('count_wheels', value)
                                    }
                                    min={1}
                                    max={5}
                                />
                            </div>
                            <Button
                                className={css.addToCart}
                                onClick={handleAddCart}
                                icon={!!cartProduct ? 'mark' : undefined}
                                text={c('productPage.addToCart')}
                                variant="black"
                            />
                            <MediaQuery size="max.xl" children={ContactUs} />
                        </div>

                        <div className={css.filters}>
                            <HeroParameters />
                            <HeroDiameters />
                            <HeroPalette />
                            <ProductServices
                                values={filterState.services}
                                onChange={(values) =>
                                    setFieldValue('services', values)
                                }
                                classNames={{ fields: css.services }}
                                services={services}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
