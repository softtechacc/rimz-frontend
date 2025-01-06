import React, { useMemo } from 'react';
import { useProduct } from 'entities/product';
import { SliderWithProgress } from 'shared/components/@parts/slider-with-progress';
import { CircleDiameter } from 'shared/components/circle-diameter';
import { getServerPath } from 'shared/lib/utils/file-server-path';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { MediaQuery } from 'shared/ui/media-query';
import css from './gallery.module.scss';

export const Gallery: React.FC = () => {
    const [t] = useDefTranslation();
    const product = useProduct();

    const gallery = useMemo(() => {
        if (!product.case) return [];

        return product.case.image_cards
            .concat(product.case.gallery)
            .map((img) => getServerPath(img.url));
    }, [product.case]);

    if (!product.case) {
        return null;
    }

    return (
        <section className={css.root} id="gallery">
            <img
                className={css.image}
                src={getServerPath(product.case.image_main.url)}
                alt=""
            />
            <div className={css.wrapper}>
                <MediaQuery
                    size="max.lg"
                    children={
                        <div className={css.row}>
                            <CircleDiameter
                                className={css.diameter}
                                value={19}
                            />
                            <p className={css.name}>HF-4T</p>
                            <p className={css.wheels}>
                                Porsch 911 <br /> on forged wheels
                            </p>
                        </div>
                    }
                />
                <SliderWithProgress
                    className={css.slider}
                    images={gallery}
                    title={t('productPage.popularRims')}
                />
            </div>
        </section>
    );
};
