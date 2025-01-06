import React from 'react';
import clsx from 'clsx';
import { Breadcrumbs } from 'shared/components/breadcrumbs';
import { RimzSelect } from 'shared/components/rimz-select';
import { Theme } from 'shared/lib/enums';
import { useCars } from 'shared/lib/hooks/use-cars';
import { getServerPath } from 'shared/lib/utils/file-server-path';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { useCases, useCasesFilter } from 'widgets/cases-screens/lib';
import css from './hero.module.scss';
import { getSelectRenderCar } from 'shared/lib/utils/render-select-value';

export const Hero: React.FC = () => {
    const [c] = useDefTranslation();
    const cases = useCases();
    const [state, setState] = useCasesFilter();
    const { sortedBrands, sortedModels } = useCars(state.brand, null);

    return (
        <div className={css.root}>
            <div className="container">
                <Breadcrumbs
                    links={[
                        { name: c('breadcrumbs.home'), href: '/' },
                        { name: c('breadcrumbs.cases') },
                    ]}
                />

                <header className={css.header}>
                    <p className={css.projects}>
                        {cases.data.length} {c('casesPage.projects')}
                    </p>
                    <div className={css.header_row}>
                        <h1 className={clsx(css.title, Theme.TEXT_GRADIENT)}>
                            {c('casesPage.page')}
                        </h1>
                        <div className={css.filters}>
                            <RimzSelect
                                value={state.brand}
                                onChange={(value) => setState('brand', value)}
                                classNames={{
                                    container: css.select_container,
                                    dropdown: css.select_dropdown,
                                    option: css.select_option,
                                    optionActive: css.select_optionActive,
                                    value: css.select_value,
                                }}
                                render={getSelectRenderCar()}
                                options={sortedBrands}
                                placeholder={c('filters.mark')}
                                renderKey="id"
                                renderName="name"
                            />
                            <RimzSelect
                                value={state.model}
                                onChange={(value) => setState('model', value)}
                                classNames={{
                                    container: css.select_container,
                                    dropdown: css.select_dropdown,
                                    option: css.select_option,
                                    optionActive: css.select_optionActive,
                                    value: css.select_value,
                                }}
                                render={{
                                    value:(data) => getSelectRenderCar().value(data)
                                }}
                                options={sortedModels}
                                placeholder={c('filters.model')}
                                disabled={sortedModels.length === 0}
                                renderKey="id"
                                renderName="name"
                            />
                        </div>
                    </div>
                </header>
            </div>
        </div>
    );
};
