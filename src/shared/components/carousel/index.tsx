import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import clsx from 'clsx';
import { useDefTranslation } from 'shared/lib/utils/translations';
import Sprite from 'shared/ui/sprite';
import SwiperCore from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import css from './carousel.module.scss';
import { SliderLightBox } from './lightbox';

interface Props {
    images: string[];
    className?: string;
    customization?: boolean;
    hoverText?: string;
    lightbox?: boolean
}

export const Carousel: React.FC<Props> = ({
    className,
    images,
    customization,
    hoverText,
    lightbox
}) => {
    const [t] = useDefTranslation();
    const [open, setOpen] = useState(false);

    const [mainSwiper, setMainSwiper] = useState<SwiperCore>();
    const [mainIndex, setMainIndex] = useState(0);

    const [subSwiper, setSubSwiper] = useState<SwiperCore>();
    const [subIndex, setSubIndex] = useState(0);

    const handleOpen = () => {
        if(lightbox) {
            setOpen(true);
        }
    }

    useEffect(() => {
        if (subSwiper) {
            subSwiper?.slideTo(mainIndex);
        }
    }, [mainIndex]);

    return (
        <div className={clsx(css.root, className)}>
            <Swiper
                className={css.main_swiper}
                onInit={setMainSwiper}
                onSlideChange={(s) => setMainIndex(s.realIndex)}
                slidesPerView={1}
                spaceBetween={10}
                style={{ height: images.length < 2 ? "100%" : "" }}
                grabCursor
            >
                {images.map((image, id) => (
                    <SwiperSlide
                        className={css.main_swiperSlide}
                        onClick={handleOpen}
                        key={image + id}
                    >
                        <img className={css.main_image} src={image} alt="" />
                        <div className={css.main_content}>
                            <ul className={css.main_info}>
                                <li className={css.main_info_item}>
                                    {t('new')}
                                    <Sprite.Default icon="lightning" />
                                </li>
                                <li className={css.main_info_item}>
                                    {t('differentRimSize')}
                                    <Sprite.Default icon="lightning" />
                                </li>
                            </ul>

                            {customization && (
                                <Link
                                    className={css.main_customizeBtn}
                                    href="/customization"
                                    prefetch={false}
                                >
                                    {t('buttons.customizeRims')}
                                    <Sprite.Default icon="wheel" />
                                </Link>
                            )}

                            {/* {hoverText && (
                                <div className={css.hover}>
                                    <p className={css.hover_text}>{hoverText}</p>
                                </div>
                            )} */}
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            {images.length > 1 && (
                <div className={css.sub}>
                    <button
                        className={css.sub_button}
                        onClick={() => subSwiper?.slidePrev()}
                        disabled={subSwiper?.isBeginning}
                    >
                        <Sprite.Default icon="arrow-left-small" />
                    </button>
                    <div className={css.sub_content}>
                        <Swiper
                            className={css.sub_swiper}
                            onInit={setSubSwiper}
                            onSlideChange={(sw) => setSubIndex(sw.realIndex)}
                            slidesPerView={'auto'}
                            spaceBetween={10}
                            grabCursor
                            allowTouchMove
                        >
                            {images.map((image, id) => (
                                <SwiperSlide
                                    className={css.sub_swiperSlide}
                                    onClick={() => mainSwiper?.slideTo(id)}
                                    key={image + id}
                                >
                                    <img
                                        className={css.sub_image}
                                        src={image}
                                        alt=""
                                    />
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                    <button
                        className={css.sub_button}
                        onClick={() => subSwiper?.slideNext()}
                        disabled={subSwiper?.isEnd}
                    >
                        <Sprite.Default
                            icon="arrow-left-small"
                            style={{ transform: 'scaleX(-1)' }}
                        />
                    </button>
                </div>
            )}
            {lightbox && (
                <SliderLightBox 
                    images={images}
                    open={open}
                    onClose={() => setOpen(false)}
                />
            )}
        </div>
    );
};
