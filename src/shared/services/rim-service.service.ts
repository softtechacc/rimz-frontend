import { IRimService, IRimServiceResult } from 'shared/lib/types';
import { instance } from 'shared/lib/utils/instance';
import { queryWithLocale } from 'shared/lib/utils/queryWithLocale';

export const rimServiceService = {
    async getAll(locale?: string) {
        const response = await instance.get<IRimServiceResult>(
            queryWithLocale('/rim-services', "_limit=50", false)
        );
        return response.data;
    },

    async getById(id: number | string, locale?: string) {
        const response = await instance.get<IRimService>(
            queryWithLocale('/rim-services/' + id, undefined, false)
        );
        return response.data;
    },
};
