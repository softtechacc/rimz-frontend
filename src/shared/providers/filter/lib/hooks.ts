import qs from 'qs';
import { useDefTranslation } from 'shared/lib/utils/translations';

export const useFilterTabs = () => {
    const [t] = useDefTranslation();

    return [
        {
            id: 'all-rims',
            name: t('filters.allRims'),
        },
        {
            id: 'by-car',
            name: t('filters.byCar'),
        },
    ] as const;
};

export type IFilterTab = ReturnType<typeof useFilterTabs>[number];
