import React from 'react';
import { useSelect } from '../../provider';
import { WithSelect } from '../../provider/with-select';
import { ISelectDefaultItem, ISelectExtends, ISelectProps } from '../../types';
import { SelectContainer } from '../select-container';
import { SelectDropdown } from '../select-dropdown';
import { SelectLabel } from '../select-label';
import clsx from 'clsx';
import { useClickOutside } from 'shared/lib/hooks/use-click-outside';
import css from './select.module.scss';

export const SelectWrapper = <T extends ISelectExtends>({
    renderKey = 'value',
    renderName = 'name',
    ...props
}: ISelectProps<T>) => {
    const { state, setState } = useSelect();
    const ref = useClickOutside(() => setState({ active: false }));

    const defaultProps = {
        ...props,
        renderKey,
        renderName,
    } as any;

    return (
        <div
            className={clsx(
                css.root,
                props.classNames?.root || css.default,
                props.disabled && css.disabled
            )}
            ref={ref}
            data-select-active={state.active}
            data-select
        >
            <SelectLabel {...defaultProps} />
            <SelectContainer {...defaultProps} />
            <SelectDropdown {...defaultProps} />
        </div>
    );
};

export const Select = <T extends ISelectExtends>(props: ISelectProps<T>) => (
    <WithSelect>
        <SelectWrapper {...(props as any)} />
    </WithSelect>
);
