import { ApiEnum } from '../enums/api.enum';
import { IStore } from '../types/general.type';
import { useQuery } from '@tanstack/react-query';

export const useStores = () => {
    const { data } = useQuery<{ results: IStore[] }>({
        queryKey: [ApiEnum.STORES],
    });
    return data?.results || [];
};
