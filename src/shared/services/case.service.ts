import { ICase, ICaseNear, ICasesList } from 'shared/lib/types';
import { instance } from 'shared/lib/utils/instance';
import { queryWithLocale } from 'shared/lib/utils/queryWithLocale';

export const caseService = {
    async getAll(query?: string, locale?: string) {
        const response = await instance.get<ICasesList>(
            queryWithLocale('/cases', query, false)
        );
        return response.data;
    },

    async getById(id: number | string, locale?: string) {
        const response = await instance.get<ICase>(
            queryWithLocale('/cases/' + id, undefined, false)
        );
        return response.data;
    },

    async getNear(id: number | string, locale?: string) {
        const response = await instance.get<ICaseNear>(
            queryWithLocale('/cases/' + id + '/near', undefined, false)
        );
        return response.data;
    }
};
