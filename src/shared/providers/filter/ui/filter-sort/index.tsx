import React, { useMemo, useState } from 'react';
import qs from "qs";
import {
    IFilterSortTypeValue,
    useFilterActions,
    useFilterSort,
    useFilterState,
} from '../../context';
import clsx from 'clsx';
import { useClickOutside } from 'shared/lib/hooks/use-click-outside';
import { MediaQuery, MediaQuerySizes } from 'shared/ui/media-query';
import Sprite from 'shared/ui/sprite';
import css from './filter-sort.module.scss';

interface Props {
    showFullSize?: MediaQuerySizes;
}

export const FilterSort = ({ showFullSize = 'max.md' }: Props) => {
    const filterState = useFilterState();
    const { setFieldValues } = useFilterActions();
    const [active, setActive] = useState(false);
    const ref = useClickOutside(() => setActive(false));
    const options = useFilterSort();

    const handleToggle = () => setActive(!active);

    const handleChange = (newValue: IFilterSortTypeValue) => {
        if (newValue !== filterState.sort) {
            setFieldValues({
                sort: newValue,
                page: 1
            });
        }
    };

    const activeValue = useMemo(() => {
        return options.find(
            (opt) => qs.stringify(opt.value) === qs.stringify(filterState.sort)
        );
    }, [options, filterState.sort])

    return (
        <div
            className={css.root}
            style={{ zIndex: active ? 100 : '' }}
            ref={ref}
        >
            <MediaQuery
                size={showFullSize}
                reserve={
                    <div className={css.list}>
                        {options.map((option) => (
                            <button
                                className={clsx(
                                    css.option,
                                    qs.stringify(filterState.sort) === qs.stringify(option.value) &&
                                        css.optionActive
                                )}
                                onClick={() => handleChange(option.value)}
                                key={option.id}
                            >
                                {option.name}
                            </button>
                        ))}
                    </div>
                }
                children={
                    <>
                        <button className={css.button} onClick={handleToggle}>
                            {activeValue?.name}
                            <Sprite.Default icon="list-unordered" />
                        </button>
                        {active && (
                            <div className={css.menu}>
                                {options.map((option) => {
                                    const isActive = qs.stringify(filterState.sort) === qs.stringify(option.value);
                                    return (
                                        <button
                                            className={clsx(
                                                css.option,
                                                isActive &&
                                                    css.optionActive
                                            )}
                                            onClick={() => handleChange(option.value)}
                                            key={option.id}
                                        >
                                            {option.name}
                                            {isActive && (
                                                <Sprite.Default
                                                    className={css.option_tick}
                                                    icon="tick"
                                                />
                                            )}
                                        </button>
                                    )
                                })}
                            </div>
                        )}
                    </>
                }
            />
        </div>
    );
};
