import React from 'react';
import Link from 'next/link';
import { getProductURL, useAvailableOptions } from 'entities/product';
import { getCoreConfig } from 'shared/lib/config';
import { numberWithCommas } from 'shared/lib/utils/format';
import { useDefTranslation } from 'shared/lib/utils/translations';
import Sprite from 'shared/ui/sprite';
import { useCustomizeState } from 'widgets/customization-screens/lib/context';
import css from './purchase.module.scss';

export const Purchase: React.FC = () => {
    const [t] = useDefTranslation();
    const { diameters } = useAvailableOptions();
    const state = useCustomizeState();

    return (
        <div className={css.root}>
            <Link
                className={css.purchaseBtn}
                href={
                    state.selected?.product_rim
                        ? getProductURL(state.selected.product_rim)
                        : {}
                }
            >
                {t('customization.purchase')}
                <Sprite.Default icon="arrow-right" />
            </Link>

            <div className={css.total}>
                <p className={css.total_title}>
                    {t('customization.totalValue')}
                </p>
                <p className={css.total_value}>
                    {getCoreConfig().currency}
                    {numberWithCommas((diameters[0]?.price || 0).toFixed(2))}
                </p>
            </div>
        </div>
    );
};
