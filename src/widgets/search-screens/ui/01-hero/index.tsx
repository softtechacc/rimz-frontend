import React from 'react';
import { useAvailableOptions } from 'entities/product';
import { RimzSelect } from 'shared/components/rimz-select';
import {
    useDefTranslation,
    useSearchTranslation,
} from 'shared/lib/utils/translations';
import { FilterDiameter } from 'shared/providers/filter';
import {
    useFilterActions,
    useFilterState,
} from 'shared/providers/filter/context';
import css from './hero.module.scss';
import { useLocale } from 'shared/lib/hooks/use-locale';

const classNames = {
    container: css.select_container,
    dropdown: css.select_dropdown,
};

export const Hero: React.FC = () => {
    const [c] = useDefTranslation();
    const filterState = useFilterState();
    const { setFieldValue } = useFilterActions();
    const options = useAvailableOptions();
    const { locale } = useLocale();

    return (
        <section className={css.root} id="hero">
            <div className="container">
                <div className={css.fields}>
                    <RimzSelect
                        classNames={classNames}
                        value={filterState.type}
                        onChange={(value) => setFieldValue('type', value)}
                        options={options.type}
                        placeholder={c('filters.type')}
                        renderKey="id"
                        renderName={("title_" + locale) as any}
                    />
                    <FilterDiameter
                        classNames={{
                            container: css.fields_container,
                            dropdown: css.fields_dropdown,
                        }}
                        value={filterState.diameter}
                        onChange={(value) => setFieldValue('diameter', value)}
                        diameters={options.diameters.map((diameter) => diameter.r)}
                        absoluteDropdown
                    />
                    {/* <RimzSelect
                        classNames={classNames}
                        value={filterState.color}
                        onChange={(value) => setFieldValue('color', value?.id!)}
                        options={options.colors}
                        placeholder={c('filters.color')}
                    /> */}
                </div>
            </div>
        </section>
    );
};
