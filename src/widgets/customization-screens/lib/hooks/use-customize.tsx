import React from 'react';
import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import qs from 'qs';
import { ApiEnum } from 'shared/lib/enums/api.enum';
import { customizationService } from 'shared/services';
import { useCustomizeState } from '../context';
import { ICustomization } from 'shared/lib/types/customization.types';

export function useCustomize() {
    const state = useCustomizeState();

    const query = React.useMemo(
        () =>
            qs.stringify({
                _limit: 50,
                model: state.car ? state.car.car_model.slug : 'urus',
            }),
        [state.car]
    );

    const { data, fetchNextPage, hasNextPage, isLoading, isFetching } = useInfiniteQuery({
        queryKey: [ApiEnum.CUSTOMIZE, query],
        queryFn: ({ pageParam }) => customizationService.getAll(
            qs.stringify({
                ...qs.parse(query),
                page: pageParam
            })
        ),
        initialPageParam: 1,
        getNextPageParam: (lastPage) => {
            if(lastPage && lastPage.meta.page < lastPage.meta.pageCount) {
                return lastPage.meta.page + 1;
            }
        }
    });
    
    const normalizedData = React.useMemo(
        () => {
            return (data?.pages || []).reduce(
                (acc, item) => [...acc, ...item.results],
                [] as ICustomization[]
            )
        },
        [data]
    );

    const lastMeta = React.useMemo(
        () => {
            const pages = (data?.pages || []);
            const last = pages[pages.length - 1];
            if(!last) {
                return {
                    pageSize: 50,
                    pageCount: 1,
                    page: 1,
                    total: 1
                }
            }
            return last.meta;
        },
        [data]
    );

    return { 
        data, 
        lastMeta,
        normalizedData,
        isLoading, 
        isFetching,
        fetchNextPage, 
        hasNextPage,
    };
}
