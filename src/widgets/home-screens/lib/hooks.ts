import { useQuery } from '@tanstack/react-query';
import { ApiEnum } from 'shared/lib/enums/api.enum';
import { ICasesList } from 'shared/lib/types';
import { useDefTranslation } from 'shared/lib/utils/translations';

export const useHomeSearchSortType = () => {
    const [t] = useDefTranslation();

    return [
        {
            id: 'size',
            name: t('filters.bySize'),
        },
        {
            id: 'car',
            name: t('filters.byCar'),
        },
    ] as const;
};

export const useHomeCases = () => {
    const { data } = useQuery<ICasesList>({ queryKey: [ApiEnum.HOME_CASES] });
    return data?.results || [];
};

export const useHomeCasesLength = () => {
    const { data } = useQuery<ICasesList>({ queryKey: [ApiEnum.HOME_CASES] });
    return data?.meta.total || 0;
}