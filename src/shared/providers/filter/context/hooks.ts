import { useContext } from 'react';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { FilterContext } from './context';
import { FilterSortEnum, IFilter, IFilterOptional } from './types';
import { getFilterInitialValue } from './utils';

export const useFilterActions = () => {
    const { value: state, setValue: setState } = useContext(FilterContext);

    const setFieldValue = <T extends keyof IFilter>(
        key: T,
        value: IFilter[T],
        revalidate?: boolean
    ) => {
        const newData = { ...state, [key]: value };

        newData.errors = revalidate ? getErrors(newData) : newData.errors; 

        setState(newData);

    };

    const setFieldValues = (data: IFilterOptional, savePage?: boolean) => {
        setState({
            ...state,
            ...data,
            page: savePage ? state.page : 1,
        });
    };

    const reset = () => {
        setState(getFilterInitialValue());
    };

    const tabReset = () => {
        setState({
            ...getFilterInitialValue(),
            sort: state.sort,
        });
    };

    const update = () => {
        setState({ ...state, counterUpdate: state.counterUpdate + 1 });
    };

    const getErrors = (data: IFilter) => {
        
        const errors: Record<string, string> = {};

        // if (data.type === null) {
        //     errors.type = 'Choose a type';
        // }

        if (data.color === null) {
            errors.color = 'Choose a color';
        }

        return errors;
    }

    const validate = () => {
        const errors = getErrors(state);

        setFieldValue('errors', errors);

        return Object.keys(errors).length === 0;
    };

    return { reset, tabReset, setFieldValue, setFieldValues, update, validate };
};

export const useFilterState = () => {
    return useContext(FilterContext).value;
};

export const useFilterSort = () => {
    const [t] = useDefTranslation();

    return [
        {
            id: FilterSortEnum.POPULAR,
            name: t('filters.popularModels'),
            value: {
                views: "DESC",
                model: "ASC"
            }
        },
        {
            id: FilterSortEnum.NEW,
            name: t('filters.newProducts'),
            value: {
                createdAt: "DESC"
            }
        },
    ] as const;
};

export type IFilterSortType = ReturnType<typeof useFilterSort>[number];
export type IFilterSortTypeValue = IFilterSortType['value'];