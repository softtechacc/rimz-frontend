import qs from "qs";
import { IFilter } from "shared/providers/filter/context";

export const searchToQuery = (query: Record<string, any>) => {
    const parsed = qs.parse(qs.stringify(query));
    const data = {
        page: parsed.page || 1,
        _limit: 12,
        typeId: parsed.typeId,
        diameters: parsed.diameters || undefined,
        orderBy: parsed.orderBy || { views: 'DESC' },
        brand: parsed.brand
    };
    return qs.stringify(data);
};

export const filterToQuery = (filter: IFilter) => {
    const query = {
        page: filter.page,
        _limit: 12,
        typeId: filter.type?.id || undefined,
        diameters: filter.diameter || undefined,
        orderBy: filter.sort,
        brand: filter.mark?.name || undefined,
    };
    return qs.stringify(query);
}

export const queryToSearch = (query: string) => {
    const { _limit, ...state } = qs.parse(query) as Record<string, any>;

    return qs.stringify({
        page: +state.page > 1 ? state.page : undefined,
        diameters: state.diameters || undefined,
        brand: state.brand,
        typeId: state.typeId,
        orderBy: state.orderBy
    });
}