import { useMemo } from 'react';
import { useRouter } from 'next/router';
import { useInfiniteQuery } from '@tanstack/react-query';
import qs from 'qs';
import { ApiEnum } from 'shared/lib/enums/api.enum';
import { ICase, ICasesList } from 'shared/lib/types';
import { caseService } from 'shared/services';
import { useCasesFilter } from './context';

export const useCases = () => {
    const [filter] = useCasesFilter();

    const query = useMemo(() => {
        return qs.stringify({ 
            brand: filter.brand?.name,
            model: filter.model?.name,
            _limit: 100, 
            orderBy: { createdAt: 'ASC' } 
        });
    }, [filter]);

    const { data } = useInfiniteQuery<ICasesList>({
        queryKey: [ApiEnum.CASES_LIST, query],
        queryFn: () => caseService.getAll(query),
        initialPageParam: 1,
        getNextPageParam: () => undefined,
    });

    return {
        data: (data?.pages || []).reduce(
            (acc, item) => [...acc, ...item.results],
            [] as ICase[]
        ),
    };
};
