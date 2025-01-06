import React, { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import clsx from 'clsx';
import { ProductForged } from 'entities/product';
import { Theme } from 'shared/lib/enums';
import { ApiEnum } from 'shared/lib/enums/api.enum';
import { useLocale } from 'shared/lib/hooks/use-locale';
import { IProductRimCap, IProductRimCapList } from 'shared/lib/types';
import { getServerPath } from 'shared/lib/utils/file-server-path';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { FilterHelper, useFilterState } from 'shared/providers/filter/context';
import { MediaQuery } from 'shared/ui/media-query';
import { Swiper, SwiperSlide } from 'swiper/react';
import { useCartService, useCartState } from 'widgets/cart/lib';
import css from './forged.module.scss';

export const Forged: React.FC = () => {
    const { data } = useQuery<IProductRimCapList>({
        queryKey: [ApiEnum.RIM_CAP_CATALOG],
    });
    const { locale } = useLocale();
    const [t] = useDefTranslation();
    const { cart, orders } = useCartState();
    const { addOrder, removeOrder } = useCartService();
    const filterState = useFilterState();

    const handleAddRimCap = async function (rimCap: IProductRimCap) {
        if (cart.data) {
            try {
                const cap = orders.find((order) => order.product[0]?.product_type === "rim-cap");
                if(cap) {
                    await removeOrder(cap.id);
                }
                const entity = FilterHelper.createRimCapEntity(
                    rimCap,
                    { count_wheels: 1 },
                    cart.data.id
                );
                await addOrder(entity);
            } catch (error) {
                console.log('error', error);
            }
        }
    };

    const handleRemoveRimCap = async function (orderId: number) {
        await removeOrder(orderId);
    };

    const List = useMemo(() => {
        if (!data || data.results.length === 0) return [];

        return data.results.map((item) => {
            const order = orders.find(
                (order) =>
                    order.product[0].product_type === 'rim-cap' &&
                    order.product[0].entity.id === item.id
            );

            return (
                <ProductForged
                    classNames={{
                        root: css.product,
                        colors: css.productColors,
                        colorsItem: css.productColorsItem,
                    }}
                    id={item.id}
                    title={item.title[locale]}
                    images={item.gallery.map((item) => getServerPath(item.url))}
                    basePrice={item.basePrice}
                    active={!!order}
                    onClick={() =>
                        !!order
                            ? handleRemoveRimCap(order.id)
                            : handleAddRimCap(item)
                    }
                    key={item.id}
                />
            );
        });
    }, [cart, data, filterState]);

    if (List.length === 0) {
        return null;
    }

    return (
        <section className={css.root} id="forged">
            <div className="container">
                <h3 className={clsx(css.title, Theme.TEXT)}>
                    {t('productPage.forgedCaps')}
                </h3>
                {/* <p className={css.text}>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                    do eiusmod
                </p> */}
                <MediaQuery
                    size="max.md"
                    reserve={
                        <Swiper
                            className={css.swiper}
                            slidesPerView={'auto'}
                            spaceBetween={22}
                            grabCursor
                        >
                            {List.map((item) => (
                                <SwiperSlide
                                    className={css.swiper_slide}
                                    key={item.key}
                                >
                                    {item}
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    }
                    children={<div className={css.list}>{List}</div>}
                />
            </div>
        </section>
    );
};
