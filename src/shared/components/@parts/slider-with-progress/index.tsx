import React, { useEffect, useState } from 'react';
import { CircularProgressbar } from 'react-circular-progressbar';
import clsx from 'clsx';
import { formatNumberWithZero } from 'shared/lib/utils/format';
import SwiperCore, { Autoplay, SwiperOptions } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import css from './slider-with-progress.module.scss';

const temp = [
    '/img/temp/g-1.jpg',
    '/img/temp/g-2.jpg',
    '/img/temp/g-3.jpg',
    '/img/temp/g-4.jpg',
    '/img/temp/g-1.jpg',
    '/img/temp/g-2.jpg',
    '/img/temp/g-3.jpg',
    '/img/temp/g-4.jpg',
];

interface Props {
    className?: string;
    images?: string[];
    title: string;
}

export const SliderWithProgress: React.FC<Props> = ({
    title,
    className,
    images,
}) => {
    const [swiperCore, setSwiperCore] = useState<SwiperCore>();
    const [swiperIndex, setSwiperIndex] = useState(1);
    const [rendered, setRendered] = useState(false);

    const options: SwiperOptions = {
        slidesPerView: 3,
        spaceBetween: 4,
        modules: [Autoplay],
        autoplay: {
            delay: 2000,
            disableOnInteraction: false,
        },
        breakpoints: {
            991: {
                slidesPerView: 4,
            },
        },
        grabCursor: true,
        loop: true,
    };

    const activeSlideIndex =
        (swiperIndex + +(swiperCore?.params.slidesPerView || 0)) %
            temp.length || temp.length;

    useEffect(() => {
        if (!rendered) setRendered(true);
    }, [rendered]);

    if (!rendered) {
        return null;
    }

    return (
        <div className={clsx(css.root, className)}>
            <div className={css.container}>
                <Swiper
                    className={css.swiper}
                    {...options}
                    onInit={(s) => {
                        setSwiperCore(s);
                        setSwiperIndex(s.realIndex);
                    }}
                    onSlideChange={(s) => setSwiperIndex(s.realIndex)}
                >
                    {(images || temp).map((item, id) => (
                        <SwiperSlide key={item + id}>
                            <img
                                className={css.swiper_image}
                                src={item}
                                loading="lazy"
                                alt=""
                            />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
            <div className={css.content}>
                <p className={css.content_text}>{title}</p>
                <div className={css.content_row}>
                    <div className={css.content_slide}>
                        {formatNumberWithZero(activeSlideIndex)}/
                        {formatNumberWithZero(temp.length)}
                    </div>
                    <CircularProgressbar
                        className={css.content_progressbar}
                        value={activeSlideIndex}
                        maxValue={temp.length}
                        styles={{
                            path: {
                                stroke: 'rgba(234, 234, 234, 1)',
                            },
                            trail: {
                                stroke: 'rgba(234, 234, 234, 0.2)',
                            },
                        }}
                        strokeWidth={22}
                    />
                </div>
            </div>
        </div>
    );
};
