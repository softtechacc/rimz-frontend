import React, { useState } from 'react';
import { AppProps } from 'next/app';
import {
    FilterContext,
    IFilterOptional,
    getFilterInitialValue,
} from '../../context';

interface Props {
    children?: React.ReactNode;
    data?: IFilterOptional;
}

export const FilterProvider: React.FC<Props> = ({ data = {}, children }) => {
    const [value, setValue] = useState({ ...getFilterInitialValue(), ...data });

    return (
        <FilterContext.Provider value={{ value, setValue }}>
            {children}
        </FilterContext.Provider>
    );
};

export const withFilterProvider =
    (component: (props: AppProps) => JSX.Element, value?: IFilterOptional) =>
    (props: AppProps) => {
        return <FilterProvider data={value}>{component(props)}</FilterProvider>;
    };
