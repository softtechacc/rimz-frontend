import { useCallback, useMemo, useState } from 'react';
import { useRouter } from 'next/router';
import Cookies from 'js-cookie';
import { cartService } from 'shared/services';
import { useAppDispatch, useAppSelector } from 'app/store';
import { initCart, selectCart } from 'app/store/features/cartSlice';
import { fetchCartAsync } from 'app/store/features/cartSlice/async-cart';
import { getOrderPrice } from './utils';

export const useCartState = () => {
    const cart = useAppSelector(selectCart);

    const getToken = () => Cookies.get('cart-token');

    // Orders

    const orders = useMemo(() => {
        return cart.data?.orders || [];
    }, [cart]);

    const totalOrdersPrice = useMemo(() => {
        return orders.reduce((sum, item) => {
            const price = getOrderPrice(item);
            return sum + price.price + price.services;
        }, 0);
    }, [cart]);

    return {
        cart,
        getToken,

        orders,
        totalOrdersPrice,
    };
};

export const useCartService = () => {
    const router = useRouter();
    const dispatch = useAppDispatch();

    const setToken = (token: string) =>
        Cookies.set('cart-token', token, {
            path: '/',
            expires: 30,
        });

    const refetchCart = async () => {
        await dispatch(fetchCartAsync(router.locale));
    };

    const initFetchCart = useCallback(async () => {
        const data = await cartService.getOrCreateToken(router.locale);
        setToken(data.slug);
        dispatch(initCart(data));
    }, []);

    /* Orders */

    const addOrder = useCallback(async (orderBody: Record<string, any>) => {
        try {
            const data = await cartService.addOrder(orderBody, router.locale);
            await refetchCart();
            return data;
        } catch (error) {}
    }, []);

    const updateOrder = useCallback(
        async (orderId: number, orderBody: Record<string, any>) => {
            try {
                const data = await cartService.updateOrder(orderId, orderBody);
                await refetchCart();
                return data;
            } catch (error) {}
        },
        []
    );

    const removeOrder = useCallback(async (orderId: number) => {
        try {
            const data = await cartService.removeOrder(orderId, router.locale);
            await refetchCart();
            return data;
        } catch (error) {
            console.log('[Removing error]', error);
        }
    }, []);

    return {
        refetchCart,
        initFetchCart,
        addOrder,
        removeOrder,
        updateOrder,
    };
};
