import React, { useMemo } from 'react';
import { CSSTransition } from 'react-transition-group';
import { useSelect } from '../../provider';
import { ISelectExtends, ISelectProps } from '../../types';
import clsx from 'clsx';
import css from './select-dropdown.module.scss';

export const SelectDropdown = <T extends ISelectExtends>({
    classNames,
    render,
    options,
    renderKey,
    renderName,
    value,
    dropdownAnimation,
    onChange,
}: ISelectProps<T>) => {
    const { state, setState } = useSelect();

    const valueValue = useMemo(
        () =>
            value && typeof value === 'object'
                ? (value as any)[renderKey!]
                : value,
        [value]
    );

    const renderOptions = useMemo(() => {
        const activeName =
            typeof value === 'object' ? (value as any)?.[renderName!] : value;

        if (activeName === state.inputValue || state.inputValue === '') {
            return options;
        }

        return options.filter((option) => {
            const optionName = (
                option && typeof option === 'object'
                    ? (option as any)[renderName!]
                    : option
            )
                .toString()
                .toLowerCase();

            return optionName.includes(state.inputValue.toString().toLowerCase());
        });
    }, [renderName, options, value, state.inputValue]);

    const handleChange = (option: T) => {
        const key =
            option && typeof option === 'object'
                ? (option as any)[renderKey!]
                : option;
        if (key !== valueValue) {
            onChange?.(option);
            setState({ active: false });
        }
    };

    if (renderOptions.length === 0 && options.length > 0) {
        return null;
    }

    return (
        <CSSTransition
            classNames={dropdownAnimation?.css || css}
            timeout={
                dropdownAnimation?.timeout !== undefined
                    ? dropdownAnimation.timeout
                    : 200
            }
            in={state.active}
            mountOnEnter
            unmountOnExit
        >
            <div
                className={clsx(
                    css.dropdown,
                    classNames?.dropdown || css.dropdown_default
                )}
                data-select="dropdown"
            >
                {render?.dropdownContainer ? (
                    render.dropdownContainer(options)
                ) : (
                    <div
                        className={clsx(
                            css.dropdownContainer,
                            classNames?.dropdownContainer ||
                                css.dropdownContainer_default
                        )}
                        data-select="dropdown-container"
                    >
                        {renderOptions.map((option) => {
                            const key =
                                option && typeof option === 'object'
                                    ? (option as any)[renderKey!]
                                    : option;
                            const isActive = key === valueValue;

                            return (
                                <React.Fragment key={key as any}>
                                    <div
                                        className={clsx(
                                            !render?.option && [
                                                css.option,
                                                classNames?.option ||
                                                    css.option_default,
                                                isActive &&
                                                    (classNames?.optionActive ||
                                                        css.optionActive_default),
                                            ]
                                        )}
                                        onClick={() => handleChange(option)}
                                        data-select="option"
                                    >
                                        {render?.option &&
                                            render.option(option, isActive)}
                                        {!render?.option && (
                                            <span>
                                                {typeof option === 'object'
                                                    ? (option as any)[
                                                          renderName!
                                                      ]
                                                    : option}
                                            </span>
                                        )}
                                    </div>
                                </React.Fragment>
                            );
                        })}
                    </div>
                )}
            </div>
        </CSSTransition>
    );
};
