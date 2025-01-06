import React from 'react';
import { getServerPath } from 'shared/lib/utils/file-server-path';
import { MediaQuery } from 'shared/ui/media-query';
import { EffectCreative } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import { useCase } from 'widgets/case-page-screens';
import css from './content-wheels.module.scss';

export const ContentWheels: React.FC = () => {
    const caseData = useCase();
    
    return (
        <div className={css.root}>
            <div className="container">
                <MediaQuery
                    size="max.lg"
                    reserve={
                        <div className={css.images}>
                            {caseData.image_cards.map((item) => (
                                <img
                                    className={css.images_item}
                                    src={getServerPath(item.url)}
                                    key={item.url}
                                    alt=""
                                />
                            ))}
                        </div>
                    }
                    children={
                        <Swiper
                            className={css.swiper}
                            spaceBetween={36}
                            slidesPerView={1}
                            effect="creative"
                            creativeEffect={{
                                perspective: true,
                                limitProgress: 3,
                                prev: {
                                    translate: ['-106%', '5%', 0],
                                    rotate: [0, 0, -7],
                                    origin: 'bottom',
                                },
                                next: {
                                    translate: ['106%', '5%', 0],
                                    rotate: [0, 0, 7],
                                    origin: 'bottom',
                                },
                            }}
                            modules={[EffectCreative]}
                        >
                            {caseData.image_cards.map((item) => (
                                <SwiperSlide className={css.swiper_slide} key={item.url}>
                                    <img
                                        className={css.image}
                                        src={getServerPath(item.url)}
                                        alt=""
                                    />
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    }
                />
            </div>
        </div>
    );
};
