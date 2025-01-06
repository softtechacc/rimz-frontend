import React, { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Gallery } from 'shared/components/gallery';
import { getCoreConfig } from 'shared/lib/config';
import { ApiEnum } from 'shared/lib/enums/api.enum';
import { IProductOurs } from 'shared/lib/types';
import { getServerPath } from 'shared/lib/utils/file-server-path';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { MediaQuery } from 'shared/ui/media-query';
import { Swiper, SwiperSlide } from 'swiper/react';
import css from './product.module.scss';

const tags = [['Lorem ipsum'], ['Lorem ipsum'], ['Lorem ipsum']];

export const Product: React.FC = () => {
    const [t] = useDefTranslation();
    const { data } = useQuery<IProductOurs>({
        queryKey: [ApiEnum.OUR_PRODUCTS],
    });

    const products = useMemo(
        () => [
            {
                products: data?.monoblock || [],
                priceFrom: 7560,
                title: t('monoblock'),
                tags: [],
            },
            {
                products: data?.modular || [],
                priceFrom: 7560,
                title: t('modular'),
                tags: [],
            },
            {
                products: data?.all_design || [],
                priceFrom: 7560,
                title: t('allDesign'),
                tags: [],
            },
        ],
        [data]
    );

    return (
        <section className={css.root} id="production">
            <div className="container">
                <p className={css.suptitle}>
                    {/* <span>003</span> */}
                    <span>{t('homePage.product.suptitle')}</span>
                </p>

                <div className={css.head}>
                    <h3 className={css.title}>{t('homePage.product.title')}</h3>

                    <MediaQuery
                        size="min.lg"
                        children={
                            <p className={css.text}>
                                <img src="/img/icons/ur-1.svg" alt="" />
                                <span>{t('homePage.product.text')}</span>
                            </p>
                        }
                    />
                </div>
            </div>

            <div className={css.products}>
                <Swiper
                    className={css.swiper}
                    slidesPerView={'auto'}
                    grabCursor
                    // loop
                >
                    {products.map((item) => (
                        <SwiperSlide
                            className={css.swiper_slide}
                            key={item.title}
                        >
                            <Gallery
                                images={item.products.map((item) =>
                                    getServerPath(item.gallery[0]?.url)
                                )}
                                className={css.product_gallery}
                            />

                            <div className={css.product_content}>
                                <p className={css.product_from}>
                                    {t('homePage.product.from')}{' '}
                                    {getCoreConfig().currency}
                                    {item.priceFrom}
                                </p>

                                <p className={css.product_title}>
                                    {item.title}
                                </p>

                                {/* <ul className={css.product_tags}>
                                    {item.tags.map((item, id) => (
                                        <li
                                            className={css.product_tags_item}
                                            key={item + id}
                                        >
                                            {item}
                                        </li>
                                    ))}
                                </ul> */}
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
};
