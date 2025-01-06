import React, { useMemo } from 'react';
import { ContentWheels } from '../02.01-content-wheels';
import { ContentExterior } from '../02.02-content-exterior';
import clsx from 'clsx';
import { Button } from 'shared/components/button';
import { getCoreConfig } from 'shared/lib/config';
import { Theme } from 'shared/lib/enums';
import { getServerPath } from 'shared/lib/utils/file-server-path';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { useCase } from 'widgets/case-page-screens';
import css from './content.module.scss';
import { useLocale } from 'shared/lib/hooks/use-locale';

export const Content: React.FC = () => {
    const [c] = useDefTranslation();
    const caseData = useCase();
    const { getLocaleLink } = useLocale();

    const product = useMemo(() => {
        const products = caseData.product_rims || [];
        return products[products.length - 1];
    }, [caseData]);

    return (
        <section className={css.root} id="content">
            <img
                className={css.bigimage}
                src={getServerPath(caseData.image_main.url)}
                alt=""
            />

            {product && (
                <div
                    className={css.price}
                    style={{ gridTemplateColumns: !product ? '1fr' : '' }}
                >
                    <div className={css.price_right}>
                        <img
                            className="img-fill"
                            src={getServerPath(caseData.image_product.url)}
                            alt=""
                        />
                    </div>
                    <div className={css.price_left}>
                        <div className={css.price_inner}>
                            <img
                                className={css.price_img}
                                src={getServerPath(product.gallery[0]?.url)}
                                alt=""
                            />

                            <p className={css.price_price}>
                                from {getCoreConfig().currency}4,000.00
                            </p>
                            <p className={clsx(css.price_name, Theme.TEXT)}>
                                {product.model}
                            </p>
                            <Button
                                className={css.catalogBtn}
                                text={c('catalog')}
                                component="a"
                                href={getLocaleLink("/catalog")}
                                icon="arrow-right"
                                variant="black"
                            />
                        </div>
                    </div>
                </div>
            )}

            <ContentWheels />

            <ContentExterior />
        </section>
    );
};
