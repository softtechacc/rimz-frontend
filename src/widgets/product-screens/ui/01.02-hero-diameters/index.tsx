import React from 'react';
import clsx from 'clsx';
import { useAvailableOptions } from 'entities/product';
import { Theme } from 'shared/lib/enums';
import { useDefTranslation } from 'shared/lib/utils/translations';
import {
    useFilterActions,
    useFilterState,
} from 'shared/providers/filter/context';
import css from './hero-diameters.module.scss';

export const HeroDiameters: React.FC = () => {
    const [c] = useDefTranslation();
    const { setFieldValues } = useFilterActions();
    const { diameter } = useFilterState();
    const { diameters } = useAvailableOptions();

    return (
        <div className={css.root}>
            <h3 className={clsx(css.title, Theme.TEXT)}>
                {c('productPage.diameters')}
            </h3>
            <div className={css.inputs}>
                {diameters.map((dm) => (
                    <button
                        className={clsx(
                            css.diameter,
                            diameter == dm.id && css.diameterActive
                        )}
                        onClick={() =>
                            setFieldValues({
                                diameter: dm.id,
                                count_wheels: 1,
                            })
                        }
                        key={dm.r}
                    >
                        R{dm.r}
                    </button>
                ))}
            </div>
        </div>
    );
};
