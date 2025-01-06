import React from 'react';
import clsx from 'clsx';
import { Theme } from 'shared/lib/enums';
import { useCars } from 'shared/lib/hooks/use-cars';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { useOrderActions, useOrderState } from 'widgets/cart-screens/context';
import { RimzSelect } from 'shared/components/rimz-select';
import { getSelectRenderCar } from 'shared/lib/utils/render-select-value';
import css from './checkout-model.module.scss';

const classNames = {
    container: css.select_container,
    dropdown: css.select_dropdown,
};

const years = [2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2022, 2023, 2024].sort((a,b) => b - a);

export const CheckoutModel: React.FC = () => {
    const formState = useOrderState();
    const { setFieldValue, setFieldValues } = useOrderActions();
    const [t] = useDefTranslation();
    const { sortedBrands, sortedModels } = useCars(formState.mark, null);

    return (
        <div className={css.root}>
            <p className={clsx(css.suptitle, Theme.TEXT)}>
                {t('cartPage.specifyCar')}
            </p>
            <div className={css.fields}>
                <RimzSelect
                    classNames={classNames}
                    value={formState.mark}
                    onChange={(value) =>
                        setFieldValues({
                            mark: value,
                            model: null,
                            year: null,
                        })
                    }
                    render={getSelectRenderCar()}
                    options={sortedBrands}
                    placeholder={t('filters.mark')}
                    renderKey="id"
                    renderName="name"
                />
                <RimzSelect
                    classNames={classNames}
                    value={formState.model}
                    onChange={(value) => setFieldValue('model', value)}
                    options={sortedModels}
                    disabled={sortedModels.length === 0}
                    render={{
                        value: (data) => getSelectRenderCar().value(data),
                    }}
                    placeholder={t('filters.model')}
                    renderKey="id"
                    renderName="name"
                />
                <RimzSelect
                    classNames={classNames}
                    value={formState.year}
                    onChange={(value) => setFieldValue('year', value)}
                    options={years}
                    placeholder={t('filters.year_of_issue')}
                    disabled={formState.model === null}
                />
            </div>
        </div>
    );
};
