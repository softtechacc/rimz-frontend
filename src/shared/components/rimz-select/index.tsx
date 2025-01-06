import React, { useMemo, useState } from 'react';
import clsx from 'clsx';
import { Select } from 'shared/ui/select';
import { ISelectExtends, ISelectProps } from 'shared/ui/select/types';
import css from './rimz-select.module.scss';

interface ExtraProps {
    enabledInput?: boolean;
}

export const RimzSelect = <T extends ISelectExtends>({
    classNames,
    error,
    enabledInput,
    options,
    ...props
}: (ISelectProps<T> & ExtraProps) & { error?: string | number | boolean }) => {
    const [value, setValue] = useState('');

    const optionsList = useMemo(
        () => {
            const key = props.renderName;

            if(value.trim() === "") {
                return options;
            }

            return options.filter(
                (option) => {
                    let str = typeof option === 'string' ? option : (option as any)[key];
                    return str.toString().toLowerCase().includes(value.toLowerCase());
                }
            )
        },
        [value, options]
    );
    
    return (
        <div className={clsx(css.main, error && css._error)}>
            <Select
                {...(props as any)}
                label={null}
                classNames={{
                    root: clsx(css.root, classNames?.root),
                    arrow: clsx(css.arrow, classNames?.arrow),
                    container: clsx(css.container, classNames?.container),
                    dropdown: clsx(css.dropdown, classNames?.dropdown),
                    dropdownContainer: clsx(
                        css.dropdownContainer,
                        classNames?.dropdownContainer
                    ),
                    icon: clsx(css.icon, classNames?.icon),
                    label: clsx(css.label, classNames?.label),
                    option: clsx(css.option, classNames?.option),
                    optionActive: clsx(
                        css.optioActive,
                        classNames?.optionActive
                    ),
                }}
                dropdownAnimation={
                    props.dropdownAnimation || {
                        timeout: 0,
                    }
                }
                options={optionsList}
                render={{
                    ...(props.render || {}),
                    valueContainer(data) {
                        return (
                            <div
                                className={clsx(
                                    css.vcont,
                                    classNames?.valueContainer
                                )}
                            >
                                {!data && (
                                    <p
                                        className={clsx(
                                            css.vcont_placeholder,
                                            classNames?.placeholder
                                        )}
                                        data-select="placeholder"
                                    >
                                        {enabledInput 
                                            ? <input 
                                                placeholder={props.placeholder}
                                                value={value}
                                                className={css.customInput}
                                                onChange={(ev) => setValue(ev.target.value)}
                                            />
                                            : props.placeholder}
                                    </p>
                                )}
                                {data && (
                                    <>
                                        {props.render?.valueContainer ? (
                                            props.render.valueContainer(
                                                data as any
                                            )
                                        ) : (
                                            <p className={css.vcont_container}>
                                                <span
                                                    className={clsx(
                                                        css.vcont_placeholder,
                                                        classNames?.placeholder
                                                    )}
                                                    data-select="placeholder"
                                                >
                                                    {props.placeholder}
                                                </span>
                                                {props.render?.value ? (
                                                    props.render.value(
                                                        props.value
                                                    )
                                                ) : (
                                                    <span
                                                        className={clsx(
                                                            css.vcont_value,
                                                            classNames?.value
                                                        )}
                                                        data-select="value"
                                                    >
                                                        {typeof data ===
                                                        'object'
                                                            ? (data as any)[
                                                                  props
                                                                      .renderName
                                                              ]
                                                            : data}
                                                    </span>
                                                )}
                                            </p>
                                        )}
                                    </>
                                )}
                            </div>
                        );
                    },
                }}
            />
            {error && <p className={css.error}>{error}</p>}
        </div>
    );
};
