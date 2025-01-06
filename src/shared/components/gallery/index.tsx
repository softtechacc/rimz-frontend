import React, { useState } from 'react';
import clsx from 'clsx';
import { EffectCreative } from 'swiper';
import SwiperCore from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import css from './gallery.module.scss';

interface Props {
    className?: string;
    images: string[];
}

interface Transform {
    rotate: number;
    scale: number;
    zIndex: number;
    y: string;
}

export const Gallery: React.FC<Props> = ({ images, className }) => {
    const [swiperCore, setSwiperCore] = useState<SwiperCore>();

    return (
        <div className={clsx(css.root, className)}>
            <Swiper
                className={css.swiper}
                modules={[EffectCreative]}
                effect="creative"
                creativeEffect={{
                    perspective: true,
                    limitProgress: 3,
                    prev: {
                        rotate: [0, 0, -7],
                        translate: ['-7.25%', 0, -100],
                    },
                    next: {
                        rotate: [0, 0, 7],
                        translate: ['7.25%', 0, -100],
                    },
                }}
                onInit={setSwiperCore}
                nested
            >
                {images.map((image, id) => (
                    <SwiperSlide
                        className={css.swiper_slide}
                        onClick={() => swiperCore?.slideTo(id)}
                        key={image + id}
                    >
                        <img 
                            className={css.image} 
                            src={image} 
                            loading="lazy"
                            alt="" 
                        />
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};
