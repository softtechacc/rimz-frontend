import React from 'react';
import { getServerPath } from 'shared/lib/utils/file-server-path';
import { MediaQuery } from 'shared/ui/media-query';
import { Swiper, SwiperSlide } from 'swiper/react';
import { useCase } from 'widgets/case-page-screens';
import css from './content-exterior.module.scss';

export const ContentExterior: React.FC = () => {
    const caseData = useCase();

    return (
        <div className={css.root}>
            <MediaQuery
                size="max.lg"
                reserve={
                    <div className={css.images}>
                        {caseData.gallery.map((item) => (
                            <div className={css.images_item} key={item.url}>
                                <img src={getServerPath(item.url)} alt="" />
                            </div>
                        ))}
                    </div>
                }
                children={
                    <Swiper
                        className={css.swiper}
                        slidesPerView={1.2}
                        breakpoints={{
                            768: {
                                slidesPerView: 1.9,
                                spaceBetween: 14,
                            },
                        }}
                        spaceBetween={4}
                    >
                        {caseData.gallery.map((item) => (
                            <SwiperSlide
                                className={css.swiper_slide}
                                key={item.url}
                            >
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
    );
};
