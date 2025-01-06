import {
    IProductAvailableOptions,
    IProductOurs,
    IProductRim,
    IProductRimList,
} from 'shared/lib/types';
import { instance } from 'shared/lib/utils/instance';
import { queryWithLocale } from 'shared/lib/utils/queryWithLocale';

export const productRimService = {
    async getAll(query?: string, locale?: string) {
        const response = await instance.get<IProductRimList>(
            queryWithLocale('/product-rims', query, false)
        );
        return response.data;
    },

    async getById(id: number | string, locale?: string) {
        const response = await instance.get<IProductRim>(
            queryWithLocale('/product-rims/' + id, undefined, false)
        );
        return response.data;
    },

    async getAvailableOptions(locale?: string) {
        const response = await instance.get<IProductAvailableOptions>(
            queryWithLocale('/product-rims/available-options', undefined, false)
        );
        return response.data;
    },

    async getOurPoruducts() {
        const response = await instance.get<IProductOurs>('/product-rims/our-products');
    return response.data;
    },

    async postView(id: number, locale?: string) {
        const response = await instance.post<number>(
            queryWithLocale('/product-rims/' + id + '/view', undefined, false)
        );
        return response.data;
    },
};
