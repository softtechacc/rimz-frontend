import React from "react";
import css from "./colors.module.scss";
import clsx from "clsx";

interface Props {
    options: string[];
    value: string;
    labelIcon?: string;
    className?: string;    
    onChange?: (value: string) => void;
}

export const Colors: React.FC<Props> = ({
    options,
    value,
    labelIcon,
    onChange,
    className
}) => {
    return (
        <div className={clsx(css.root, className)}>
            {labelIcon && (
                <div className={css.label}>
                    <img src={labelIcon} alt="" />
                </div>
            )}
            {options.map((color) => (
                <button 
                    className={css.option}
                    onClick={() => color !== value && onChange?.(color)}
                    disabled={color === value}
                    key={color}
                >
                    {(color.startsWith('#') || color.startsWith('rgb')) 
                        ? <span className={css.option_color} style={{ background: color }} />
                        : <img className={css.option_image} src={color} alt="" />}
                </button>
            ))}
        </div>
    );
};