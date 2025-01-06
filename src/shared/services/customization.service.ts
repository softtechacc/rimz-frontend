import { ICustomizationResponse } from "shared/lib/types/customization.types";
import { instance } from "shared/lib/utils/instance";
import { queryWithLocale } from "shared/lib/utils/queryWithLocale";

export const customizationService = {
    async getAll(query?: string, locale?: string) {
        const response = await instance.get<ICustomizationResponse>(
            queryWithLocale('/customizations', query, false)
        );
        return response.data;
    },

    async getAvailableYears() {
        const response = await instance.get<number[]>(
            queryWithLocale('/customizations/cars/years')
        );
        return response.data;
    }
};
