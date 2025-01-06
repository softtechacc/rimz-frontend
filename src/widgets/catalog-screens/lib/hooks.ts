import { useEffect, useMemo } from 'react';
import { useRouter } from 'next/router';
import { useQuery } from '@tanstack/react-query';
import qs from 'qs';
import { ApiEnum } from 'shared/lib/enums/api.enum';
import { IProductRimList } from 'shared/lib/types';
import { IFilter, useFilterState } from 'shared/providers/filter/context';
import { productRimService } from 'shared/services';
import { filterToQuery, queryToSearch } from './utils';
import { ICarItem } from 'shared/lib/types/car.types';
import { Optionally } from 'shared/ui/marquee/types';
import { useAvailableOptions } from 'entities/product';
import { carService } from 'shared/services/car.service';

export const useCatalogRims = () => {
    const router = useRouter();
    const filter = useFilterState();

    const query = useMemo(
        () => filterToQuery(filter),
        [filter.page, filter.counterUpdate, filter.sort]
    );

    useEffect(() => {
        router.push({ query: queryToSearch(query) }, undefined, {
            shallow: true,
        });
    }, [query]);

    const { data } = useQuery<IProductRimList>({
        queryKey: [ApiEnum.PRODUCT_CATALOG, query],
        queryFn: () => productRimService.getAll(query, router.locale),
    });

    return data;
};

export const useCatalogInitialFilter = () => {
    const router = useRouter();
    const {data} = useQuery<ICarItem>({ 
        queryKey: [ApiEnum.CATALOG_CAR, router.query.brand],
        queryFn: () => carService.getCarByBrandAndModel(qs.stringify({ brandName: router.query.brand })) 
    });
    const options = useAvailableOptions();

    const filter: Optionally<IFilter> = useMemo(() => {
        const parsed = qs.parse(qs.stringify(router.query));

        return {
            mark: data?.brand || null,
            diameter: parsed.diameters ? +parsed.diameters : null,
            page: +(parsed.page || 1),
            sort: parsed.orderBy as any || { views: "DESC" },
            type: options.type.find((type) => type.id === +(parsed.typeId || -1))
        }
    }, [router.query]);

    return filter
};
