
import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import qs from 'qs';
import { useCustomizeCar } from './use-customize-car';
import { ApiEnum } from 'shared/lib/enums/api.enum';
import { ICustomizationResponse } from 'shared/lib/types/customization.types';

export function useCustomizeInitial() {
    const car = useCustomizeCar();

    const customizationString = qs.stringify({
        _limit: 50,
        model: car?.car_model.slug,
    });

    const { data } = useInfiniteQuery<ICustomizationResponse>({
        queryKey: [ApiEnum.CUSTOMIZE, customizationString],
        getNextPageParam: () => undefined,
        initialPageParam: 1,
    });

    return {
        car: car || null,
        selected: (data?.pages || [])[0]?.results[0] || null,
    };
}
