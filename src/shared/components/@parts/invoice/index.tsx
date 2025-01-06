import React, { useMemo } from 'react';
import clsx from 'clsx';
import dayjs from 'dayjs';
import { Button } from 'shared/components/button';
import { Theme } from 'shared/lib/enums';
import { ICart } from 'shared/lib/types';
import { numberWithCommas } from 'shared/lib/utils/format';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { useThemeState } from 'shared/providers/theme';
import Sprite from 'shared/ui/sprite';
import { getOrderPrice } from 'widgets/cart/lib';
import css from './invoice.module.scss';
import { useLocale } from 'shared/lib/hooks/use-locale';

interface Props {
    cart: ICart;
    onClose?: () => void;
}

export const Invoice: React.FC<Props> = ({ cart, onClose }) => {
    const [t] = useDefTranslation();
    const theme = useThemeState();
    const { locale } = useLocale();

    const totalPrice = useMemo(() => {
        return cart.orders.reduce(
            (acc, order) =>
                acc +
                getOrderPrice(order).price +
                getOrderPrice(order).services,
            0
        );
    }, [cart]);

    return (
        <div className={css.root}>
            {/* Header */}
            <header className={css.header}>
                <img
                    className={css.logo}
                    src={`/img/icons/logo${theme === 'light' ? '-black-gradient' : ''}.svg`}
                    alt=""
                />

                <div className={css.header_right}>
                    <div className={css.header_column}>
                        <p className={css.invcode}>
                            # INV - {cart.id.toString().padStart(6, '0')}
                        </p>
                        <p className={clsx(css.title, Theme.TEXT)}>
                            {t('invoice.title')}
                        </p>
                    </div>
                    <button className={css.closeBtn} onClick={onClose}>
                        <Sprite.Default icon="close-md" />
                    </button>
                </div>
            </header>
            {/* Info */}
            <div className={css.info}>
                <ul className={css.info_left}>
                    <li className={css.info_item}>
                        <p className={css.info_suptitle}>{t('from')}</p>
                        <p className={clsx(css.info_name, Theme.TEXT)}>–––</p>
                        <p className={clsx(css.info_company, Theme.TEXT)}>
                            –––
                        </p>
                        <p className={css.info_point}>–––</p>
                        <p className={css.info_point}>–––</p>
                        <p className={css.info_point}>–––</p>
                        <p className={css.info_point}>–––</p>
                    </li>
                    <li className={css.info_item}>
                        <p className={css.info_suptitle}>{t('to')}</p>
                        <p className={clsx(css.info_name, Theme.TEXT)}>–––</p>
                        <p className={clsx(css.info_company, Theme.TEXT)}>
                            –––
                        </p>
                        <p className={css.info_point}>–––</p>
                        <p className={css.info_point}>–––</p>
                        <p className={css.info_point}>–––</p>
                        <p className={css.info_point}>{cart.email}</p>
                        <p className={css.info_point}>
                            {t('invoice.phone')}: {cart.phoneNumber}
                        </p>
                    </li>
                </ul>

                <ul className={css.info_right}>
                    <li className={css.info_row}>
                        <span>{t('invoice.title')} #</span>
                        <strong className={Theme.TEXT}>
                            {/* {cart.id.toString().padStart(6, '0')} */}–––
                        </strong>
                    </li>
                    <li className={css.info_row}>
                        <span>{t('invoice.issue_date')}</span>
                        <strong className={Theme.TEXT}>
                            {/* {dayjs().format('MMM DD, YYYY')} */}–––
                        </strong>
                    </li>
                    <li className={css.info_row}>
                        <span>{t('invoice.due_date')}</span>
                        <strong className={Theme.TEXT}>
                            {dayjs().add(1, 'day').format('MMM DD, YYYY')}
                        </strong>
                    </li>
                    <li className={css.info_row}>
                        <span>{t('invoice.currency')}</span>
                        <strong className={Theme.TEXT}>USD</strong>
                    </li>
                </ul>
            </div>
            {/* Details */}
            <p className={clsx(css.details_title, Theme.TEXT)}>
                {t('invoice.details')}
            </p>
            <ul className={css.orders}>
                <li className={css.orders_title}>
                    <p className={css.orders_title_column}>
                        {t('invoice.qty')}
                    </p>
                    <p className={css.orders_title_column}>
                        {t('invoice.description')}
                    </p>
                    <p className={css.orders_title_column}>
                        {t('invoice.price')}
                    </p>
                    <p className={css.orders_title_column}>
                        {t('invoice.amount')}
                    </p>
                </li>
                {cart.orders.map((order) => (
                    <li className={css.orders_item} key={order.id}>
                        <p className={css.orders_column}>
                            {order.product[0].count}
                        </p>
                        <p className={css.orders_column}>
                            {order.product[0].product_type === "rim"
                                ? order.product[0].entity.model
                                : order.product[0].entity.title[locale]}
                        </p>
                        <p className={css.orders_column}>$4100.00</p>
                        <p className={css.orders_column}>
                            $
                            {numberWithCommas(
                                (
                                    getOrderPrice(order).price +
                                    getOrderPrice(order).services
                                ).toFixed(2)
                            )}
                        </p>
                    </li>
                ))}
            </ul>
            <div className={css.orders_bottom}>
                <div className={css.orders_info}>
                    <p className={css.toPay}>{t('invoice.toPay')}</p>
                    <p className={clsx(css.price, Theme.TEXT)}>
                        ${numberWithCommas(totalPrice.toFixed(2))}
                    </p>
                    <div className={css.buttons}>
                        <Button
                            text={t('invoice.payNow')}
                            variant="black"
                            icon="arrow-right"
                        />
                        <Button
                            className={css.downloadPdf}
                            text={t('invoice.downloadPdf')}
                            variant="black-outlined"
                            icon="pdf"
                            disabled
                        />
                        <p className={css.emailed}>{t('invoice.emailed')}</p>
                    </div>
                </div>
                <ul className={css.orders_extra}>
                    <li className={css.orders_extra_item}>
                        <span>{t('invoice.shippingCosts')}</span>
                        <strong className={Theme.TEXT}>–––</strong>
                    </li>
                    <li className={css.orders_extra_item}>
                        <span>{t('invoice.tax')}</span>
                        <strong className={Theme.TEXT}>–––</strong>
                    </li>
                    <li className={css.orders_extra_item}>
                        <span>{t('invoice.total')}</span>
                        <strong className={Theme.TEXT}>
                            ${numberWithCommas(totalPrice.toFixed(2))}
                        </strong>
                    </li>
                </ul>
            </div>
        </div>
    );
};
