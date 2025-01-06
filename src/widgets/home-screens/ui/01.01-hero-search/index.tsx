import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import clsx from 'clsx';
import { getProductURL, useAvailableOptions } from 'entities/product';
import qs from 'qs';
import { Button } from 'shared/components/button';
import { RimzSelect } from 'shared/components/rimz-select';
import { ApiEnum } from 'shared/lib/enums/api.enum';
import { useCars } from 'shared/lib/hooks/use-cars';
import { useLocale } from 'shared/lib/hooks/use-locale';
import { IProductRimList } from 'shared/lib/types';
import { getServerPath } from 'shared/lib/utils/file-server-path';
import { getSelectRenderCar } from 'shared/lib/utils/render-select-value';
import { useDefTranslation } from 'shared/lib/utils/translations';
import {
    FilterDiameter,
    IFilterTab,
    useFilterTabs,
} from 'shared/providers/filter';
import {
    useFilterActions,
    useFilterState,
} from 'shared/providers/filter/context';
import { productRimService } from 'shared/services';
import css from './hero-search.module.scss';

export const HeroSearch: React.FC = () => {
    const filterState = useFilterState();
    const { tabReset, setFieldValue, setFieldValues } = useFilterActions();
    const types = useFilterTabs();
    const [activeType, setActiveType] = useState<IFilterTab>(types[0]);
    const [t] = useDefTranslation();
    const options = useAvailableOptions();
    const { brands } = useCars(null, null);
    const { getLocaleLink } = useLocale();

    const filterBrands = useMemo(() => {
        return brands
            .filter((brand) => brand.product_rims.count > 0)
            .sort((a, b) => a.name.localeCompare(b.name))
    }, [brands]);

    const { data, refetch } = useQuery<IProductRimList>({
        queryKey: [ApiEnum.HOME_PRODUCTS, filterState.diameter],
        queryFn: () =>
            productRimService.getAll(
                qs.stringify({
                    orderBy: { createdAt: 'DESC' },
                    _limit: 8,
                })
            ),
    });

    const handleType = (type: IFilterTab) => {
        if (activeType.id !== type.id) {
            tabReset();
            setActiveType(type);
        }
    };

    const Rims = useMemo(
        () => (
            <div
                className={clsx(
                    css.rims,
                    (data?.results || []).length > 2 && css.scroll
                )}
            >
                {(data?.results || []).map((rim) => (
                    <Link
                        className={css.rims_item}
                        href={getProductURL(rim)}
                        // target="_blank"
                        prefetch={false}
                    >
                        <img
                            src={getServerPath(rim.gallery[0]?.url)}
                            loading="lazy"
                            alt=""
                        />
                    </Link>
                ))}
            </div>
        ),
        [data]
    );

    useEffect(() => {
        if (activeType.id === 'all-rims') {
            refetch();
        }
    }, [filterState.diameter, activeType]);

    return (
        <div className={css.form}>
            <div className={css.header}>
                <div className={css.header_left}>
                    <p className={css.header_title}>
                        {t('homePage.form.title')}
                    </p>
                </div>
            </div>

            <div className={css.tabs}>
                {types.map((item) => (
                    <button
                        className={clsx(
                            css.tabs_item,
                            item.id === activeType.id && css.tabs_itemActive
                        )}
                        onClick={() => handleType(item)}
                        key={item.id}
                    >
                        {item.name}
                    </button>
                ))}
            </div>

            <form className={css.fields}>
                {activeType.id === 'all-rims' && (
                    <FilterDiameter
                        classNames={{
                            container: css.diameter_container,
                            dropdown: css.diameter_dropdown,
                        }}
                        value={filterState.diameter}
                        onChange={(value) => setFieldValue('diameter', value)}
                        diameters={options.diameters.map((item) => item.r)}
                        isStatic
                        absoluteDropdown
                    />
                )}

                {activeType.id === 'by-car' && (
                    <div className={css.brands}>
                        {filterBrands.map((brand) => (
                            <Link 
                                className={css.brands_item}
                                href={"/catalog?brand=" + brand.name} 
                                prefetch={false}
                                key={brand.id}
                            >
                                <img src={getServerPath(brand.icon?.url)} alt="" />
                                {brand.name}
                            </Link>
                        ))}
                        {/* <RimzSelect
                            classNames={{ root: css.select }}
                            value={filterState.mark}
                            onChange={(item) =>
                                setFieldValues({
                                    mark: item,
                                    model: null,
                                    year_of_issue: null,
                                    modification: null,
                                })
                            }
                            options={brands}
                            placeholder={t('filters.mark')}
                            render={getSelectRenderCar()}
                            renderKey="id"
                            renderName="name"
                        /> */}
                    </div>
                )}

                {activeType.id === 'all-rims' && (
                    <>
                        {Rims}
                        <div className={css.controls}>
                            <Button
                                className={css.controls_goToCatalog}
                                href={getLocaleLink('/catalog')}
                                text={t('buttons.goToCatalog')}
                                icon="arrow-right"
                                component="a"
                                variant="black"
                            />
                        </div>
                    </>
                )}
            </form>
        </div>
    );
};
