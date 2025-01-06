import { ICart } from 'shared/lib/types';
import { instance } from 'shared/lib/utils/instance';
import { queryWithLocale } from 'shared/lib/utils/queryWithLocale';

export const cartService = {
    /* Cart */

    async getCart(cartId: string, locale?: string) {
        const response = await instance.get<ICart>(
            queryWithLocale('/carts/' + cartId, undefined, false)
        );
        return response.data;
    },

    async getOrCreateToken(locale?: string) {
        const response = await instance.post<ICart>(
            queryWithLocale('/carts/get', undefined, false),
        );
        return response.data;
    },

    async createCart(data: string, locale?: string) {
        const response = await instance.post<Omit<ICart, 'goods'>>(
            queryWithLocale('/carts', undefined, false),
            {
                activity: data,
            }
        );
        return response.data;
    },

    async placeAnOrder(data: Record<string,any>, locale?: string) {
        const response = await instance.put<ICart>(
            queryWithLocale('/carts/place-an-order', undefined, false),
            data
        );
        return response.data;
    },

    async updateActivity(cartId: number, locale?: string) {
        const response = await instance.put<Omit<ICart, 'goods'>>(
            queryWithLocale(
                '/carts/' + cartId + '/update-activity',
                undefined,
                false
            )
        );
        return response.data;
    },

    /* Orders */

    async removeOrder(orderId: number, locale?: string) {
        const response = await instance.delete<any>(
            queryWithLocale('/orders/' + orderId, undefined, false)
        );
        return response.data;
    },

    async addOrder(order: Record<string, any>, locale?: string) {
        const response = await instance.post<any>(
            queryWithLocale('/orders', undefined, false),
            { data: order }
        );
        return response.data;
    },

    async updateOrder(orderId: number, data: Record<string, any>, locale?: string) {
        const response = await instance.put<any>(
            queryWithLocale('/orders/' + orderId, undefined, false),
            { data }
        );
        return response.data;
    },
};
