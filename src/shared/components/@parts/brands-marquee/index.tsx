import React, { useCallback } from 'react';
import clsx from 'clsx';
import { Marquee } from 'shared/ui/marquee';
import { MediaQuery } from 'shared/ui/media-query';
import css from './brands-marquee.module.scss';

interface Props {
    theme?: 'dark' | 'light';
    className?: string;
}

export const BrandsMarquee: React.FC<Props> = ({
    theme = 'dark',
    className,
}) => {
    const Brands = useCallback(
        () => (
            <>
                {/* <div className={css.marquee_item}>
                    <img loading="lazy" src={`/img/brands/jaguar-${theme}.svg`} alt="" />
                </div> */}
                <div className={css.marquee_item}>
                    <img
                        src={`/img/brands/volkswagen-${theme}.svg`}
                        loading="lazy"
                        alt=""
                    />
                </div>
                <div className={css.marquee_item}>
                    <img
                        src={`/img/brands/lamborghini-${theme}.svg`}
                        loading="lazy"
                        alt=""
                    />
                </div>
                <div className={css.marquee_item}>
                    <img
                        src={`/img/brands/mercedes-${theme}.svg`}
                        loading="lazy"
                        alt=""
                    />
                </div>
                <div className={css.marquee_item}>
                    <img
                        src={`/img/brands/porsche-${theme}.svg`}
                        loading="lazy"
                        alt=""
                    />
                </div>
                <div className={css.marquee_item}>
                    <img src={`/img/brands/audi-${theme}.svg`} alt="" />
                </div>
                <div className={css.marquee_item}>
                    <img
                        src={`/img/brands/aston-martin-${theme}.svg`}
                        loading="lazy"
                        alt=""
                    />
                </div>
                <div className={css.marquee_item}>
                    <img
                        src={`/img/brands/maserati-${theme}.svg`}
                        loading="lazy"
                        alt=""
                    />
                </div>
                <div className={css.marquee_item}>
                    <img
                        src={`/img/brands/bentley-${theme}.svg`}
                        loading="lazy"
                        alt=""
                    />
                </div>
                <div className={css.marquee_item}>
                    <img
                        src={`/img/brands/bmw-${theme}.svg`}
                        loading="lazy"
                        alt=""
                    />
                </div>
                <div className={css.marquee_item}>
                    <img
                        src={`/img/brands/chrysler-${theme}.svg`}
                        loading="lazy"
                        alt=""
                    />
                </div>
                <div className={css.marquee_item}>
                    <img
                        src={`/img/brands/ferrari-${theme}.svg`}
                        loading="lazy"
                        alt=""
                    />
                </div>
            </>
        ),
        [theme]
    );

    return (
        <Marquee
            className={clsx(css.marquee, className)}
            direction="right"
            speed={2}
            hoverSpeed={1}
        >
            <div className={css.marquee_wrapper}>
                <Brands />
                <MediaQuery size="min.md" children={<Brands />} />
            </div>
        </Marquee>
    );
};
