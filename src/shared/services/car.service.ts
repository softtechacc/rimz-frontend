import {
    ICarBrandList,
    ICarDefault,
    ICarGeneration,
    ICarGenerationList,
    ICarItem,
    ICarModelList,
} from 'shared/lib/types/car.types';
import { instance } from 'shared/lib/utils/instance';
import { queryWithLocale } from 'shared/lib/utils/queryWithLocale';

export const carService = {
    async getDefaultCar(locale?: string) {
        const response = await instance.get<ICarDefault | null>(
            queryWithLocale('/cars/default', undefined, locale)
        );
        return response.data;
    },

    async getCarByBrandAndModel(query: string) {
        const response = await instance.get<ICarItem>(
            queryWithLocale('/cars/model', query, false)
        );
        return response.data;
    },

    async getBrands(query?: string) {
        const response = await instance.get<ICarBrandList>(
            queryWithLocale('/car-brands', query)
        );
        return response.data;
    },

    async getModels(query?: string) {
        const response = await instance.get<ICarModelList>(
            queryWithLocale('/car-models', query)
        );
        return response.data;
    },

    async getGenerations(query?: string) {
        const response = await instance.get<ICarGenerationList>(
            queryWithLocale('/car-generations', query)
        );
        return response.data;
    },

    async getGenerationById(id: string | number, locale?: string) {
        const response = await instance.get<ICarGeneration>(
            queryWithLocale('/car-generations/' + id, undefined, locale)
        );
        return response.data;
    },

};
