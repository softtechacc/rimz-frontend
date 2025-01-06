import React, { useState } from 'react';
import { ArrowFollower } from 'shared/components/arrow-follower';
import { MediaQuery } from 'shared/ui/media-query';
import SwiperCore from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import css from './gallery.module.scss';

const images = [
    '/img/about/gallery-1.jpg',
    '/img/about/gallery-2.jpg',
    '/img/about/gallery-3.jpg',
];

export const Gallery: React.FC = () => {
    const [swiperCore, setSwiperCore] = useState<SwiperCore>();

    return (
        <section className={css.root} id="gallery">
            <Swiper
                className={css.swiper}
                slidesPerView="auto"
                onInit={setSwiperCore}
                spaceBetween={10}
                breakpoints={{
                    1024: {
                        allowTouchMove: false,
                    },
                }}
                centeredSlides
                loop
            >
                {images.map((img) => (
                    <SwiperSlide className={css.swiper_slide} key={img}>
                        {({ isActive }) => (
                            <>
                                <img
                                    className={css.swiper_img}
                                    src={img}
                                    alt=""
                                />
                                {isActive && (
                                    <MediaQuery
                                        size="min.lg"
                                        children={
                                            <>
                                                <ArrowFollower
                                                    onPrev={() =>
                                                        swiperCore?.slidePrev()
                                                    }
                                                    className={css.swiper_arrow}
                                                />
                                                <ArrowFollower
                                                    onNext={() =>
                                                        swiperCore?.slideNext()
                                                    }
                                                    className={css.swiper_arrow}
                                                />
                                            </>
                                        }
                                    />
                                )}
                            </>
                        )}
                    </SwiperSlide>
                ))}
            </Swiper>
        </section>
    );
};
