import React from 'react';
import clsx from 'clsx';
import css from './radio.module.scss';

interface Props {
    className?: string;
    classNameActive?: string;
    selected?: boolean;
    children?: React.ReactNode;
    onChange?: () => void;
}

export const Radio: React.FC<Props> = ({
    children,
    className,
    classNameActive,
    selected,
    onChange,
}) => {
    return (
        <div
            className={clsx(
                css.root, className, 
                selected && [css.selected, classNameActive]
            )}
            onClick={!selected ? onChange :undefined}
        >
            {children}
            <span className={css.circle} />
        </div>
    );
};
