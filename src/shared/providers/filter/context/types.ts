import { ICarBrand, ICarGeneration, ICarModel } from 'shared/lib/types/car.types';
import { IType } from 'shared/lib/types/components';
import { Optionally } from 'shared/ui/marquee/types';
import { IFilterSortTypeValue } from './hooks';

export enum FilterSortEnum {
    POPULAR = 'popular',
    NEW = 'new',
    RECOMMENDATION = 'recommendation',
}

export interface IFilter {
    type: IType | null;
    diameter: number | null;
    services: number[];
    color: number | string | null;

    mark: ICarBrand | null;
    model: ICarModel | null;
    year_of_issue: number | null;
    modification: ICarGeneration | null;

    sort: IFilterSortTypeValue;

    count_wheels: number;
    page: number;

    counterUpdate: number;

    errors: Record<string, string>;

    rimCap: {
        productId: number;
        color: string;
    } | null;
}

export interface IFilterContext {
    value: IFilter;
    setValue: (value: IFilter) => void;
}

export type IFilterOptional = Optionally<IFilter>;
