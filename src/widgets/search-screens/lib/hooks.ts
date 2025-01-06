import { useMemo } from "react"
import qs from "qs";
import { useRouter } from "next/router";
import { useQuery } from "@tanstack/react-query";
import { ApiEnum } from "shared/lib/enums/api.enum";
import { productRimService } from "shared/services";
import { useFilterState } from "shared/providers/filter/context";

export const useSearchProducts = () => {
    const filterState = useFilterState();
    const router = useRouter();

    const query = useMemo(() => {
        return qs.stringify({
            search: router.query.search,
            _limit: 12,
            orderBy: { views: 'DESC', createdAt: 'DESC' },
            diameters: filterState.diameter,
            type: filterState.type,
            color: filterState.color
        });
    }, [filterState]);
    
    const { data } = useQuery({
        queryKey: [ApiEnum.SEARCH_RIMS, query],
        queryFn: () => productRimService.getAll(query, router.locale)
    });

    return data?.results || [];
}