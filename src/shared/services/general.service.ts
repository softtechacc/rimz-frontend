import { IStore } from './../lib/types/general.type';
import { IGeneral } from 'shared/lib/types/general.type';
import { instance } from 'shared/lib/utils/instance';
import { queryWithLocale } from 'shared/lib/utils/queryWithLocale';

export const generalService = {
    async getOne(locale?: string) {
        const response = await instance.get<IGeneral>(
            queryWithLocale('/general', undefined, locale)
        );
        return response.data;
    },

    async getStores(locale?: string) {
        const response = await instance.get<{ results: IStore[] }>(
            queryWithLocale('/stores', undefined, locale)
        );
        return response.data;
    }
};
