import React, { useEffect } from 'react';
import clsx from 'clsx';
import { Button } from 'shared/components/button';
import { ModalEnum, Theme } from 'shared/lib/enums';
import { getServerPath } from 'shared/lib/utils/file-server-path';
import { numberWithCommas } from 'shared/lib/utils/format';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { Modal, useModal } from 'shared/ui/modal';
import Sprite from 'shared/ui/sprite';
import { getOrderPrice, useCartService, useCartState } from './lib';
import { CartProduct } from './ui';
import css from './cart.module.scss';
import { IOrder } from 'shared/lib/types';
import { FilterHelper } from 'shared/providers/filter/context';
import { useRouter } from 'next/router';
import { getCoreConfig } from 'shared/lib/config';
import { useLocale } from 'shared/lib/hooks/use-locale';

export const Cart: React.FC = () => {
    const { closeModal } = useModal();
    const [t] = useDefTranslation();
    const { locale, getLocaleLink } = useLocale();

    const { orders, totalOrdersPrice } = useCartState();
    const { removeOrder, updateOrder } = useCartService();

    const handleUpdateWheels = async (product: IOrder, count_wheels: number) => {
        await updateOrder(
            product.id, 
            product.product[0].product_type === 'rim'
                ? FilterHelper.updateRimEntity(product.product[0], { count_wheels })
                : FilterHelper.updateRimCapEntity(product.product[0], { count_wheels })
        );
    }

    useEffect(() => {
        if (orders.length === 0) {
            closeModal(ModalEnum.CART);
        }
    }, [orders]);

    return (
        <div className={css.cart}>
            <header className={css.header}>
                <p className={clsx(css.header_title, Theme.TEXT)}>
                    {t('cartModal.title')}
                </p>
                <button
                    className={css.header_closeBtn}
                    onClick={() => closeModal(ModalEnum.CART)}
                >
                    <Sprite.Default icon="close-md" />
                </button>
            </header>

            <div className={css.content}>
                {orders.map((order) => {
                    const product = order.product[0];
                    return (
                        <CartProduct
                            image={getServerPath(product.entity.gallery[0]?.url)}
                            title={product.product_type === "rim"
                                ? product.entity.model
                                : product.entity.title[locale]}
                            totalPrice={getOrderPrice(order).price}
                            services={
                                product.product_type === 'rim'
                                    ? product.services
                                    : []
                            }
                            min={1}
                            max={5}
                            count={product.count}
                            onUpdate={(value) => handleUpdateWheels(order, value)}
                            onDelete={() => removeOrder(order.id)}
                            key={order.id}
                        />
                    );
                })}
            </div>

            <footer className={css.footer}>
                <p className={clsx(css.total, Theme.TEXT)}>
                    <span>{t('cartModal.total')}:</span>
                    <span style={{ textAlign: 'right' }}>
                        {getCoreConfig().currency} {numberWithCommas(totalOrdersPrice.toFixed(2))}
                    </span>
                </p>
                <div className={css.controls}>
                    <Button
                        className={css.controls_btn}
                        text={t('cartModal.goToTheCart')}
                        href={getLocaleLink("/cart")}
                        component="a"
                        variant="black-outlined"
                    />
                    <Button
                        className={css.controls_btn}
                        text={t('cartModal.placeAnOrder')}
                        href={getLocaleLink("/cart/checkout")}
                        component="a"
                        icon="arrow-right"
                        variant="black"
                    />
                </div>
            </footer>
        </div>
    );
};

export const CardModal: React.FC = () => {
    return (
        <Modal
            name={ModalEnum.CART}
            className={css.modal}
            animation={css}
            children={<Cart />}
        />
    );
};
