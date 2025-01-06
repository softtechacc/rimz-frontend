import React, { useEffect, useMemo, useRef } from 'react';
import { getTextWidthMax } from '../../lib';
import { useSelect } from '../../provider';
import { ISelectExtends, ISelectProps } from '../../types';
import clsx from 'clsx';
import Sprite from 'shared/ui/sprite';
import css from './select-container.module.scss';
import arrow_asset from '../../assets/arrow-down.svg';

export const SelectContainer = <T extends ISelectExtends>({
    disabled,
    placeholder,
    disabledInput,
    inputValue,
    value,
    renderName,
    onChangeInput,
    options,
    classNames,
    render,
    autoWidth,
    icon,
}: ISelectProps<T>) => {
    const valueContainerRef = useRef<HTMLDivElement>(null);
    const valueRef = useRef<HTMLInputElement>(null);
    const { state, setState } = useSelect();

    const valueName = useMemo(
        () =>
            value
                ? typeof value === 'object'
                    ? (value as any)[renderName!]
                    : value
                : null,
        [value]
    );

    const onChange = (ev: React.ChangeEvent<HTMLInputElement>) => {
        let val = ev.target.value;

        setState({ inputValue: val });
        onChangeInput?.(val);
    };

    const onBlur = () => {
        setState({ inputValue: valueName || '' });
    };

    const onToggle = (ev: React.MouseEvent) => {
        if(state.active && (ev.target as HTMLElement).closest("input")) {
            return;
        }
        if (!disabled) {
            setState({ active: !state.active });
        }
    };

    useEffect(() => {
        setState({
            inputValue: !!value ? valueName : '',
        });
    }, [value]);

    useEffect(() => {
        if (autoWidth === true) {
            if (valueRef.current && valueContainerRef.current) {
                const text = options.map((item) =>
                    typeof item === 'object' ? (item as any)[renderName!] : item
                );

                valueContainerRef.current.style.width = `${getTextWidthMax(text, valueRef.current) + 16}px`;
            }
        }
    }, [options]);

    return (
        <div
            className={clsx(
                css.container,
                classNames?.container || css.container_default,
                disabled && css.containerDisabled
            )}
            onClick={onToggle}
            data-select="container"
        >
            {render?.container ? (
                render.container()
            ) : (
                <>
                    {!render?.valueContainer && (
                        <div
                            className={clsx(
                                css.valueContainer,
                                classNames?.valueContainer ||
                                    css.valueContainer_default
                            )}
                            ref={valueContainerRef}
                            data-select="value-container"
                        >
                            {icon && typeof icon === 'string' && (
                                <Sprite.Default
                                    icon={icon}
                                    className={clsx(
                                        classNames?.icon,
                                        css.icon_default
                                    )}
                                />
                            )}
                            {icon && typeof icon !== 'string' && icon}
                            {disabledInput ? (
                                <>
                                    {valueName ? (
                                        <>
                                            <p
                                                className={clsx(
                                                    css.value,
                                                    classNames?.value ||
                                                        css.value_default
                                                )}
                                            >
                                                {valueName}
                                            </p>
                                        </>
                                    ) : (
                                        <p
                                            className={clsx(
                                                classNames?.placeholder
                                            )}
                                        >
                                            {placeholder}
                                        </p>
                                    )}
                                </>
                            ) : (
                                <input
                                    className={clsx(
                                        css.value,
                                        classNames?.value || css.value_default
                                    )}
                                    value={
                                        inputValue !== undefined
                                            ? inputValue
                                            : state.inputValue
                                    }
                                    placeholder={placeholder || 'Select...'}
                                    disabled={disabledInput || disabled}
                                    onChange={onChange}
                                    onBlur={onBlur}
                                    ref={valueRef}
                                    data-select="value"
                                />
                            )}
                        </div>
                    )}

                    {render?.valueContainer && render.valueContainer(value)}

                    <div
                        className={clsx(
                            css.arrow,
                            classNames?.arrow || css.arrow_default
                        )}
                    >
                        {render?.arrow ? (
                            render.arrow()
                        ) : (
                            <img src={arrow_asset.src} alt="" />
                        )}
                    </div>
                </>
            )}
        </div>
    );
};
