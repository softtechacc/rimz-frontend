import React, { useEffect, useMemo, useState } from 'react';
import clsx from 'clsx';
import { useAvailableOptions } from 'entities/product';
import { Button } from 'shared/components/button';
import { RimzSelect } from 'shared/components/rimz-select';
import { ModalEnum, Theme } from 'shared/lib/enums';
import { useCars } from 'shared/lib/hooks/use-cars';
import { useLocale } from 'shared/lib/hooks/use-locale';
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
import { useModal } from 'shared/ui/modal';
import { useCatalogInitialFilter } from 'widgets/catalog-screens/lib';
import css from './sidebar.module.scss';

const classNames = {
    container: css.select_container,
    dropdown: css.select_dropdown,
};

export const Sidebar: React.FC = () => {
    const [t] = useDefTranslation();
    const tabs = useFilterTabs();
    const data = useCatalogInitialFilter();
    const [activeTab, setActiveTab] = useState<IFilterTab>(
        data.mark ? tabs[1] : tabs[0]
    );
    const { tabReset, setFieldValue, update, setFieldValues } =
        useFilterActions();
    const filterState = useFilterState();
    const options = useAvailableOptions();
    const { sortedBrands } = useCars(null, null);
    const { locale } = useLocale();
    const { closeModal } = useModal();

    const handleChangeTab = (tab: IFilterTab) => {
        if (tab.id !== activeTab.id) {
            tabReset();
            setActiveTab(tab);
        }
    };

    const handleApply = () => {
        update();
        closeModal(ModalEnum.SIDEBAR_FILTER);
    };

    const filterBrands = useMemo(() => {
        return sortedBrands.filter((brand) => brand.product_rims.count > 0);
    }, [sortedBrands]);

    return (
        <div className={css.root}>
            <div className={css.tabs}>
                {tabs.map((tab) => (
                    <button
                        className={clsx(
                            css.tabs_item,
                            tab.id === activeTab.id && css.active
                        )}
                        onClick={() => handleChangeTab(tab)}
                        key={tab.id}
                    >
                        {tab.name}
                    </button>
                ))}
            </div>

            <div className={css.content}>
                <div className={css.content_head}>
                    <div className={css.content_left}>
                        <p className={css.content_sorting}>
                            {t('filters.sorting')}
                        </p>
                        <p className={clsx(css.content_name, Theme.TEXT)}>
                            {activeTab.name}
                        </p>
                    </div>
                </div>

                <form className={css.form}>
                    {activeTab.id === 'all-rims' && (
                        <>
                            <RimzSelect
                                classNames={classNames}
                                value={filterState.type}
                                onChange={(value) =>
                                    setFieldValue('type', value)
                                }
                                options={options.type}
                                placeholder={t('filters.type')}
                                renderKey="id"
                                renderName={(`title_` + locale) as any}
                            />
                            <FilterDiameter
                                value={filterState.diameter}
                                diameters={options.diameters.map(
                                    (item) => item.r
                                )}
                                onChange={(value) =>
                                    setFieldValue('diameter', value)
                                }
                            />
                            {/* <RimzSelect
                                classNames={classNames}
                                value={filterState.color}
                                onChange={(value) =>
                                    setFieldValue('color', value)
                                }
                                options={options.colors.map(
                                    (item) => item.color_name[locale]
                                )}
                                placeholder={t('filters.color')}
                            /> */}
                        </>
                    )}

                    {activeTab.id === 'by-car' && (
                        <>
                            <RimzSelect
                                classNames={classNames}
                                value={filterState.mark}
                                onChange={(value) =>
                                    setFieldValues({
                                        mark: value,
                                        model: null,
                                    })
                                }
                                render={getSelectRenderCar()}
                                options={filterBrands}
                                placeholder={t('filters.mark')}
                                renderKey="id"
                                renderName="name"
                                enabledInput
                            />
                            {/* <RimzSelect
                                classNames={classNames}
                                value={filterState.model}
                                onChange={(value) =>
                                    setFieldValue('model', value)
                                }
                                options={models}
                                disabled={models.length === 0}
                                render={{
                                    value: (data) =>
                                        getSelectRenderCar().value(data),
                                }}
                                placeholder={t('filters.model')}
                                renderKey="id"
                                renderName="name"
                            /> */}
                            {/* <RimzSelect
                                classNames={classNames}
                                value={filterState.year_of_issue}
                                onChange={(value) =>
                                    setFieldValue('year_of_issue', value)
                                }
                                options={[
                                    '2020',
                                    '2021',
                                    '2022',
                                    '2023',
                                    '2024',
                                ]}
                                placeholder={t('filters.year_of_issue')}
                            />
                            <RimzSelect
                                classNames={classNames}
                                value={filterState.modification}
                                onChange={(value) =>
                                    setFieldValue('modification', value)
                                }
                                options={['Option 1', 'Option 2', 'Option 3']}
                                placeholder={t('filters.modification')}
                            /> */}
                            <FilterDiameter
                                value={filterState.diameter}
                                diameters={options.diameters.map(
                                    (item) => item.r
                                )}
                                onChange={(value) =>
                                    setFieldValue('diameter', value)
                                }
                            />
                            <RimzSelect
                                classNames={classNames}
                                value={filterState.type}
                                onChange={(value) =>
                                    setFieldValue('type', value)
                                }
                                options={options.type}
                                placeholder={t('filters.type')}
                                renderKey="id"
                                renderName={(`title_` + locale) as any}
                            />
                        </>
                    )}

                    <div className={css.applyBtn}>
                        <Button
                            onClick={handleApply}
                            text={t('filters.applyBtn')}
                            variant="black"
                        />
                    </div>
                </form>
            </div>
        </div>
    );
};
