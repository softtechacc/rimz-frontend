import React, { useEffect, useMemo } from 'react';
import { useRouter } from 'next/router';
import { PriceCounter } from '../price-counter';
import clsx from 'clsx';
import { ProductServices, useAvailableOptions, useServices } from 'entities/product';
import { Theme } from 'shared/lib/enums';
import { IOrder, IOrderRim, IOrderRimCap } from 'shared/lib/types';
import { getServerPath } from 'shared/lib/utils/file-server-path';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { FilterProvider } from 'shared/providers/filter';
import {
    FilterHelper,
    useFilterActions,
    useFilterState,
} from 'shared/providers/filter/context';
import Sprite from 'shared/ui/sprite';
import { Swiper, SwiperSlide } from 'swiper/react';
import {
    cartOrderToFilter,
    getOrderPrice,
    useCartService,
    useCartState,
} from 'widgets/cart/lib';
import css from './cart-order-product.module.scss';
import { useLocale } from 'shared/lib/hooks/use-locale';
import { getLocaleTitle } from 'shared/lib/utils/get-locale-title';

interface Props {
    data: IOrder;
}

interface PropsRim {
    data: Omit<IOrder, 'product'> & {
        product: IOrderRim[];
    };
}

interface PropsRimCap {
    data: Omit<IOrder, 'product'> & {
        product: IOrderRimCap[];
    };
}

const CartOrderRim: React.FC<PropsRim> = ({ data }) => {
    const [t] = useDefTranslation();
    const filterState = useFilterState();
    const { setFieldValue } = useFilterActions();
    const services = useServices();
    const { orders } = useCartState();
    const { removeOrder, updateOrder } = useCartService();
    const router = useRouter();
    const { locale } = useLocale();
    const { colors } = useAvailableOptions();

    const product = data.product[0];

    const handleDelete = () => {
        removeOrder(data.id);
        if (orders.length === 1) {
            router.push('/catalog');
        }
    };

    const handleUpdate = async () => {
        await updateOrder(
            data.id,
            FilterHelper.updateRimEntity(product, filterState)
        );
    };

    useEffect(() => {
        handleUpdate();
    }, [filterState]);

    return (
        <div className={css.root}>
            {/* Header */}
            <div className={css.header}>
                <div className={css.header_left}>
                    <p className={css.header_code}>
                        {t('cartPage.code')} {data.id}
                    </p>
                    <p className={clsx(css.header_title, Theme.TEXT)}>
                        {product.entity.model}
                    </p>
                    <ul className={css.header_params}>
                        {/* <li className={css.header_params_item}>
                            {getLocaleTitle(product.type, locale)}
                        </li> */}
                        <li className={css.header_params_item}>
                            {colors.find((color) => filterState.color === color.id)?.color_name[locale]}
                        </li>
                    </ul>
                </div>
                <button className={css.header_deleteBtn} onClick={handleDelete}>
                    {t('cartPage.deleteOrder')}
                    <Sprite.Default icon="close-mini" />
                </button>
            </div>

            {/* Gallery */}
            <div className={css.gallery}>
                <div className={css.gallery_main}>
                    <Swiper
                        className={css.gallery_swiper}
                        slidesPerView={'auto'}
                        spaceBetween={10}
                    >
                        {product.entity.gallery.map((item) => (
                            <SwiperSlide
                                className={css.gallery_slide}
                                key={item.id}
                            >
                                <img src={getServerPath(item.url)} alt="" />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
                <PriceCounter
                    className={css.gallery_price}
                    value={filterState.count_wheels}
                    onChange={(value) => setFieldValue('count_wheels', value)}
                    price={getOrderPrice(data).price}
                    min={1}
                    max={5}
                />
            </div>

            {/* Services */}
            {product.services.length > 0 && (
                <ProductServices
                    classNames={{
                        root: css.services,
                        fields: css.services_fields,
                    }}
                    values={product.services.map((item) => item.id)}
                    onChange={(values) => setFieldValue('services', values)}
                    services={services}
                    showLite
                />
            )}
        </div>
    );
};

const CartOrderRimCap: React.FC<PropsRimCap> = ({ data }) => {
    const [t] = useDefTranslation();
    const filterState = useFilterState();
    const { orders } = useCartState();
    const { removeOrder, updateOrder } = useCartService();
    const { setFieldValue } = useFilterActions();
    const router = useRouter();
    const { locale } = useLocale();

    const product = data.product[0];

    const handleDelete = () => {
        removeOrder(data.id);
        if (orders.length === 1) {
            router.push('/catalog');
        }
    };

    const handleUpdate = async (count_wheels: number) => {
        await updateOrder(
            data.id,
            FilterHelper.updateRimCapEntity(product, { count_wheels })
        );
    };

    return (
        <div className={css.root}>
            {/* Header */}
            <div className={css.header}>
                <div className={css.header_left}>
                    <p className={css.header_code}>
                        {t('cartPage.code')} {data.id}
                    </p>
                    <div className={css.header_row}>
                        <p className={clsx(css.header_title, Theme.TEXT)}>
                            {product.entity.title[locale]}
                        </p>
                        {/* <p className={css.header_param}>{product.color}</p> */}
                    </div>
                </div>
                <button className={css.header_deleteBtn} onClick={handleDelete}>
                    {t('cartPage.deleteOrder')}
                    <Sprite.Default icon="close-mini" />
                </button>
            </div>

            <div className={css.gallery}>
                <div className={css.gallery_main}>
                    <Swiper
                        className={css.gallery_swiper}
                        slidesPerView={'auto'}
                        spaceBetween={10}
                    >
                        {product.entity.gallery.map((item) => (
                            <SwiperSlide
                                className={css.gallery_slide}
                                key={item.id}
                            >
                                <img src={getServerPath(item.url)} alt="" />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
                <PriceCounter
                    className={css.gallery_price}
                    value={product.count}
                    price={product.entity.basePrice * product.count}
                    onChange={(value) => handleUpdate(value)}
                    min={1}
                    max={5}
                />
            </div>
        </div>
    );
};

export const CartOrderProduct: React.FC<Props> = ({ data }) => {
    return (
        <FilterProvider data={cartOrderToFilter(data)}>
            {data.product[0].product_type === 'rim-cap' && (
                <CartOrderRimCap
                    data={data as unknown as PropsRimCap['data']}
                />
            )}
            {data.product[0].product_type === 'rim' && (
                <CartOrderRim data={data as unknown as PropsRim['data']} />
            )}
        </FilterProvider>
    );
};
