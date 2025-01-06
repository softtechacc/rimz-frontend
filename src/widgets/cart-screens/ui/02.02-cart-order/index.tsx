import React from 'react';
import { CartOrderProduct } from '../02.03-cart-order-product';
import { useCartState } from 'widgets/cart/lib';
import css from './cart-order.module.scss';

export const CartOrder: React.FC = () => {
    const { orders } = useCartState();

    return (
        <div className={css.root}>
            {orders.map((order) => (
                <div className={css.item} key={order.id}>
                    <CartOrderProduct data={order} />
                </div>
            ))}
        </div>
    );
};
