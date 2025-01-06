import React, { useState } from 'react';
import clsx from 'clsx';
import { Theme } from 'shared/lib/enums';
import { getServerPath } from 'shared/lib/utils/file-server-path';
import { numberWithCommas } from 'shared/lib/utils/format';
import { useDefTranslation } from 'shared/lib/utils/translations';
import Sprite from 'shared/ui/sprite';
import SwiperCore from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import css from './product-forged.module.scss';
import { getCoreConfig } from 'shared/lib/config';

interface IChangeData {
    productId: number;
}

interface Props {
    classNames?: {
        root?: string;
        colors?: string;
        colorsItem?: string;
    };
    images: string[];
    title: string;
    id: number;
    basePrice: number;
    active?: boolean;
    onChange?: (data: IChangeData | null) => void;
    onClick?: () => void;
}

export const ProductForged: React.FC<Props> = ({
    classNames,
    basePrice,
    title,
    active,
    images,
    onChange,
    onClick,
    id,
}) => {
    const [t] = useDefTranslation();
    const [swiperCore, setSwiperCore] = useState<SwiperCore>();
    const [swiperIndex, setSwiperIndex] = useState(0);

    const handleChange = () => {
        if (onClick) {
            onClick();
        }
    };

    return (
        <div
            className={clsx(css.root, active && css.active, classNames?.root)}
            onClick={handleChange}
        >
            <div className={css.block}>
                <Swiper
                    onInit={setSwiperCore}
                    onSlideChange={(s) => setSwiperIndex(s.realIndex)}
                    className={css.swiper}
                    slidesPerView={1}
                    grabCursor
                >
                    {images.map((item) => (
                        <SwiperSlide className={css.swiper_slide} key={item}>
                            <img
                                className={css.swiper_image}
                                src={item}
                                alt=""
                            />
                        </SwiperSlide>
                    ))}
                </Swiper>
                <div className={css.box}>
                    {active && (
                        <p className={css.selected}>
                            Selected
                            <Sprite.Default icon="mark" />
                        </p>
                    )}
                    <div className={css.box_bottom}>
                        <ul className={css.pagination}>
                            {Array.from({
                                length: swiperCore?.slides.length || 0,
                            }).map((_, id) => (
                                <li
                                    className={clsx(
                                        css.pagination_item,
                                        id === swiperIndex &&
                                            css.pagination_itemActive
                                    )}
                                    key={id}
                                ></li>
                            ))}
                        </ul>
                        <ul className={css.list}>
                            <li className={css.list_item}>
                                {getCoreConfig().currency}{numberWithCommas((basePrice).toFixed(2))}{' '}
                                {t('set')}
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className={css.content}>
                <p className={clsx(css.content_title, Theme.TEXT)}>{title}</p>
                {/* <p className={css.content_text}>
                    2 Basic + 8 Custom colors
                </p> */}
                {/* 
                <div className={clsx(css.colors, classNames?.colors)}>
                    {colorPalette.map((item) => (
                        <div
                            className={clsx(
                                css.colors_item,
                                classNames?.colorsItem,
                                item.name === currentColor.name && css.active
                            )}
                            style={{ background: item.color_hex || '' }}
                            onClick={() => setCurrentColor(item)}
                            key={item.name}
                        >
                            {item.color_image && (
                                <img
                                    src={getServerPath(item.color_image.url)}
                                    alt=""
                                />
                            )}
                        </div>
                    ))}
                </div> */}
            </div>
        </div>
    );
};
