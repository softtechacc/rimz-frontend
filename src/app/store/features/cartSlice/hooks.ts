import { useCallback, useMemo } from 'react';
import { useRouter } from 'next/router';
import { initCart, selectCart } from '.';
import { fetchCartAsync } from './async-cart';
import Cookies from 'js-cookie';
import { cartService } from 'shared/services';
import { useAppDispatch, useAppSelector } from 'app/store/hooks';

export const useCart = () => {
    const router = useRouter();
    const getToken = () => Cookies.get('cart-token');
    const dispatch = useAppDispatch();
    const cart = useAppSelector(selectCart);

    const setToken = (token: string) =>
        Cookies.set('cart-token', token, {
            path: '/',
            expires: 30,
        });

    const refetch = () => {
        fetchCartAsync(router.locale);
    };

    const init = useCallback(async () => {
        const data = await cartService.getOrCreateToken(router.locale);
        setToken(data.slug);
        dispatch(initCart(data));
    }, []);

    return {
        init,
        getToken,
        setToken,
        refetch,
    };
};
