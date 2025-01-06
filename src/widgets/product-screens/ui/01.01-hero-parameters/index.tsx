import React, { useEffect, useMemo, useState } from 'react';
import clsx from 'clsx';
import { useProduct } from 'entities/product';
import { RimzSelect } from 'shared/components/rimz-select';
import { Theme } from 'shared/lib/enums';
import { ICarBrand, ICarModel } from 'shared/lib/types/car.types';
import { getSelectRenderCar } from 'shared/lib/utils/render-select-value';
import { useDefTranslation } from 'shared/lib/utils/translations';
import {
    useFilterActions,
    useFilterState,
} from 'shared/providers/filter/context';
import { carService } from 'shared/services/car.service';
import css from './hero-parameters.module.scss';
import { useCars } from 'shared/lib/hooks/use-cars';

const classNames = {
    container: css.select_container,
    dropdown: css.select_dropdown,
};

export const HeroParameters: React.FC = () => {
    const [c] = useDefTranslation();
    const { setFieldValue, setFieldValues } = useFilterActions();
    const filterState = useFilterState();
    const product = useProduct();
    const { sortedBrands, sortedModels } = useCars(filterState.mark, null);

    return (
        <div className={css.root}>
            <h3 className={clsx(css.title, Theme.TEXT)}>
                {c('productPage.parameters')}
            </h3>
            <div className={css.inputs}>
                {/* <RimzSelect
                    classNames={classNames}
                    value={filterState.type}
                    onChange={(value) => setFieldValue('type', value, true)}
                    options={options.type}
                    placeholder={c('filters.type')}
                    error={filterState.errors.type}
                    renderKey="id"
                    renderName={(`title_` + locale) as any}
                /> */}
                <RimzSelect
                    classNames={classNames}
                    value={filterState.mark}
                    onChange={(value) =>
                        setFieldValues({
                            mark: value,
                            model: null,
                        })
                    }
                    options={sortedBrands.filter((brand) => brand.product_rims.count > 0)}
                    render={getSelectRenderCar()}
                    placeholder={c('filters.mark')}
                    renderKey="id"
                    renderName="name"
                    enabledInput
                />
                <RimzSelect
                    classNames={classNames}
                    value={filterState.model}
                    onChange={(value) => setFieldValue('model', value)}
                    options={sortedModels}
                    render={{
                        value: (data) => getSelectRenderCar().value(data),
                    }}
                    placeholder={c('filters.model')}
                    disabled={sortedModels.length === 0}
                    renderKey="id"
                    renderName="name"
                />
            </div>
        </div>
    );
};
