import { useQuery } from '@tanstack/react-query';
import { ApiEnum } from 'shared/lib/enums/api.enum';
import {
    IProductAvailableOptions,
    IProductRim,
    IRimServiceResult,
} from 'shared/lib/types';

export const useProduct = () => {
    const { data } = useQuery<IProductRim>({
        queryKey: [ApiEnum.PRODUCT_ITEM],
    });
    return data!;
};

export const useServices = () => {
    const { data } = useQuery<IRimServiceResult>({
        queryKey: [ApiEnum.SERVICES],
    });
    return data?.results || [];
};

export const useAvailableOptions = () => {
    const { data } = useQuery<IProductAvailableOptions>({
        queryKey: [ApiEnum.AVAILABLE_OPTIONS],
    });
    return data!;
};
