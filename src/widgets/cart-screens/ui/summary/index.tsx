import React from 'react';
import clsx from 'clsx';
import { Theme } from 'shared/lib/enums';
import { numberWithCommas } from 'shared/lib/utils/format';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { getCoreConfig } from 'shared/lib/config';
import { useLocale } from 'shared/lib/hooks/use-locale';
import { getOrderBasePrice, getOrderPrice, useCartState } from 'widgets/cart/lib';
import css from './summary.module.scss';

export const Summary: React.FC = () => {
    const [t] = useDefTranslation();
    const { orders, totalOrdersPrice } = useCartState();
    const { locale } = useLocale();

    return (
        <div className={css.root}>
            <p className={clsx(css.title, Theme.TEXT)}>
                {t('cartPage.summary')}
            </p>

            <ul className={css.list}>
                {orders.map((order) => {
                    const product = order.product[0];
                    const services = product.product_type === "rim" ? product.services : [];
                    const price = getOrderPrice(order);

                    return (
                        <li 
                            className={css.list_item}
                            key={order.id}    
                        >
                            <div className={css.list_item_inner}>
                                <div className={css.list_left}>
                                    <p className={clsx(css.list_title, Theme.TEXT)}>
                                        {product.count + services.length} {t('cartPage.itemForTotal')}
                                    </p>
                                </div>
                                <p className={clsx(css.list_price, Theme.TEXT)}>
                                    {getCoreConfig().currency} {numberWithCommas(price.all.toFixed(2))}
                                </p>
                            </div>

                            <div className={css.list_item_inner}>
                                <div className={css.list_left}>
                                    <p className={clsx(css.list_title, Theme.TEXT)}>
                                        {product.product_type === "rim" ? product.entity.model : product.entity.title?.[locale]}
                                    </p>
                                </div>
                                <p className={clsx(css.list_price, Theme.TEXT)}>
                                    {getCoreConfig().currency} {numberWithCommas(price.price.toFixed(2))}
                                </p>
                            </div>
                            
                            {services.map((service) => (
                                <div className={css.list_item_inner}>
                                    <div className={css.list_left}>
                                        <p className={clsx(css.list_title, Theme.TEXT)}>
                                            {service.text[locale]}
                                        </p>
                                    </div>
                                    <p className={clsx(css.list_price, Theme.TEXT)}>
                                        {getCoreConfig().currency} {numberWithCommas(service.price.toFixed(2))}
                                    </p>
                                </div>
                            ))}
                        </li>
                    )
                })}
            </ul>

            <p className={clsx(css.total, Theme.TEXT)}>
                <span>{t('cartPage.total')}:</span>
                <span>{getCoreConfig().currency} {numberWithCommas(totalOrdersPrice.toFixed(2))}</span>
            </p>
        </div>
    );
};
