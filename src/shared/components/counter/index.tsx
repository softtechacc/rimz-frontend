import React from 'react';
import clsx from 'clsx';
import css from './counter.module.scss';

interface Props {
    value: number;
    onChange: (value: number) => void;
    min?: number;
    max?: number;
    className?: string;
    variant?: 'default' | 'gray';
}

export const Counter: React.FC<Props> = ({
    onChange,
    value,
    min,
    max,
    className,
    variant = "default",
}) => {
    const handleSubtract = () => value !== min && onChange(value - 1);
    const handleAdd = () => value !== max && onChange(value + 1);

    return (
        <div className={clsx(css.root, css[variant], className)}>
            <button
                className={css.button}
                onClick={handleSubtract}
                disabled={min === value}
                data-class="button"
            >
                -
            </button>
            <span 
                className={css.value}
                data-class="value"
            >{value}</span>
            <button
                className={css.button}
                onClick={handleAdd}
                disabled={max === value}
                data-class="button"
            >
                +
            </button>
        </div>
    );
};
