import React from 'react';
import clsx from 'clsx';
import countryNumbers from 'shared/json/country-numbers.json';
import { Input } from 'shared/ui/input';
import { Select } from 'shared/ui/select';
import css from './phone-input.module.scss';

const codes = countryNumbers
    .map((item) => ({
        image: item.image,
        code: item.dial_code,
        name: item.name,
    }))
    .filter((item) => typeof item.code === 'string' && item.code !== '0');

interface PhoneValue {
    code: string;
    number: string;
}

interface Props {
    value: PhoneValue;
    onChange: (value: PhoneValue) => void;
    onBlur?: (ev: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    className?: string;
}

export const PhoneInput: React.FC<Props> = ({ onChange, value, className, onBlur }) => {
    return (
        <div className={clsx(css.form_number, className)}>
            <Select
                classNames={{
                    root: css.select,
                    container: css.select_container,
                    option: css.select_option,
                    optionActive: css.select_optionActive,
                    value: css.select_value,
                    valueContainer: css.select_valueContainer,
                    arrow: css.select_arrow,
                    dropdown: css.select_dropdown,
                    dropdownContainer: css.select_dropdownContainer,
                }}
                value={{ image: '', name: '', code: value.code }}
                onChange={(number) =>
                    onChange({ ...value, code: number?.code || '+371' })
                }
                render={{
                    option(data, active) {
                        return (
                            <div
                                className={clsx(
                                    css.select_option,
                                    active && css.select_optionActive
                                )}
                            >
                                {/* <img src={data.image} alt="" /> */}
                                {data.name}
                                <span>{data.code}</span>
                            </div>
                        );
                    },
                }}
                renderKey="name"
                renderName="code"
                dropdownAnimation={{ timeout: 0 }}
                options={codes}
                disabledInput
            />
            <Input
                className={{
                    root: css.input,
                    field: css.input_field,
                    input: css.input_input,
                }}
                value={value.number}
                onChange={(ev) =>
                    onChange({ ...value, number: ev.target.value })
                }
                onBlur={onBlur}
                placeholder="44 09 90 00"
                name="number"
            />
        </div>
    );
};
