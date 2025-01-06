import React from 'react';
import { useQuery } from '@tanstack/react-query';
import clsx from 'clsx';
import { ProductPopular, getProductURL, useAvailableOptions } from 'entities/product';
import { Theme } from 'shared/lib/enums';
import { ApiEnum } from 'shared/lib/enums/api.enum';
import { IProductRimList } from 'shared/lib/types';
import { getServerPath } from 'shared/lib/utils/file-server-path';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { MediaQuery } from 'shared/ui/media-query';
import { Swiper, SwiperSlide } from 'swiper/react';
import css from './popular.module.scss';

export const Popular: React.FC = () => {
    const [t] = useDefTranslation();
    const { diameters } = useAvailableOptions();

    const { data } = useQuery<IProductRimList>({
        queryKey: [ApiEnum.PRODUCT_POPULAR],
    });

    if (!data || data.results.length === 0) {
        return null;
    }

    const Items = data.results.map((item) => (
        <ProductPopular
            classNames={{ root: css.product }}
            url={getProductURL(item)}
            model={item.model}
            minPrice={diameters[0]?.price || 0}
            img={getServerPath(item.gallery[0]?.url)}
            // colors={{
            //     basic: 2,
            //     custom: 8
                // basic: item.colorPalette.filter((i) => i.type === 'Base color')
                //     .length,
                // custom: item.colorPalette.filter(
                //     (i) => i.type === 'Custom color'
                // ).length,
            // }}
            key={item.id}
        />
    ));

    return (
        <section className={css.root} id="popular">
            <div className="container">
                <h3 className={clsx(css.title, Theme.TEXT)}>
                    {t('productPage.popularRims')}
                </h3>

                <MediaQuery
                    size="max.md"
                    reserve={
                        <Swiper
                            className={css.swiper}
                            slidesPerView={'auto'}
                            spaceBetween={22}
                            grabCursor
                        >
                            {Items.map((item) => (
                                <SwiperSlide
                                    className={css.swiper_slide}
                                    key={item.key}
                                >
                                    {item}
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    }
                    children={
                        <div className={css.list}>
                            {Items}
                        </div>
                    }
                />
            </div>
        </section>
    );
};
