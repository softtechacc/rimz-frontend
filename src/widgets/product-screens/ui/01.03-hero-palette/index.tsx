import React from 'react';
import clsx from 'clsx';
import { useAvailableOptions } from 'entities/product';
import { Theme } from 'shared/lib/enums';
import { useLocale } from 'shared/lib/hooks/use-locale';
import { getServerPath } from 'shared/lib/utils/file-server-path';
import { useDefTranslation } from 'shared/lib/utils/translations';
import {
    useFilterActions,
    useFilterState,
} from 'shared/providers/filter/context';
import { Swiper, SwiperSlide } from 'swiper/react';
import css from './hero-palette.module.scss';

export const HeroPalette: React.FC = () => {
    const [t] = useDefTranslation();
    const filterState = useFilterState();
    const { setFieldValue } = useFilterActions();
    const { colors } = useAvailableOptions();
    const { locale } = useLocale();

    return (
        <div className={clsx(css.root, filterState.errors.color && css._error)}>
            <h2 className={clsx(css.title, Theme.TEXT)}>
                {t('productPage.colorPalette')}{' '}
                {filterState.errors.color
                    ? `(${filterState.errors.color})`
                    : ''}
            </h2>
            <p className={css.text} dangerouslySetInnerHTML={{ __html: t('productPage.haveQuestion') }} />
            <Swiper
                className={css.palette}
                slidesPerView={'auto'}
                spaceBetween={10}
            >
                {colors.map((item) => (
                    <SwiperSlide
                        className={clsx(
                            css.palette_slide,
                            filterState.color === item.id && css.active
                        )}
                        onClick={() => setFieldValue('color', item.id, true)}
                        key={item.id}
                    >
                        <img
                            className={css.palette_img}
                            src={getServerPath(item.image?.url)}
                            alt=""
                        />
                        <div className={css.palette_content}>
                            {/* <p className={css.palette_type}>
                                {item.color_type[locale]}
                            </p> */}
                            <p className={clsx(css.palette_color, Theme.TEXT)}>
                                {item.color_name[locale]}
                            </p>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};
