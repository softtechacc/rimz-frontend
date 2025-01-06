import React from 'react';
import { CartSidebar } from '../02.01-cart-sidebar';
import { CartOrder } from '../02.02-cart-order';
import css from './cart.module.scss';

export const Cart: React.FC = () => {
    return (
        <section className={css.root} id="cart">
            <div className="container">
                <div className={css.wrapper}>
                    <div className={css.wrapper_left}>
                        <CartOrder />
                    </div>
                    <div className={css.wrapper_right}>
                        <CartSidebar />
                    </div>
                </div>
            </div>
        </section>
    );
};
