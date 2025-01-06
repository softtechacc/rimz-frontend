import { createContext, useContext } from 'react';
import { ICarBrand, ICarModel } from 'shared/lib/types/car.types';

export interface ICasesFilter {
    brand: ICarBrand | null;
    model: ICarModel | null;
}

type ICasesFilterContext = [ICasesFilter, (data: ICasesFilter) => void];

export const CasesFilterContext = createContext<ICasesFilterContext>([
    { brand: null, model: null },
    () => {},
]);

export const useCasesFilter = () => {
    const [state, _setState] = useContext(CasesFilterContext);

    const setState = <K extends keyof ICasesFilter>(
        key: K,
        value: ICasesFilter[K]
    ) => {
        _setState({ ...state, [key]: value });
    };

    return [state, setState] as const;
};
