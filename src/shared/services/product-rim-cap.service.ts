import { IProductRimCap, IProductRimCapList } from 'shared/lib/types';
import { instance } from 'shared/lib/utils/instance';
import { queryWithLocale } from 'shared/lib/utils/queryWithLocale';

export const productRimCapService = {
    async getAll(query?: string, locale?: string) {
        const response = await instance.get<IProductRimCapList>(
            queryWithLocale('/product-rim-caps', query, locale)
        );
        return response.data;
    },

    async getById(id: number | string, locale?: string) {
        const response = await instance.get<IProductRimCap>(
            queryWithLocale('/product-rim-caps/' + id, undefined, locale)
        );
        return response.data;
    },
};
