import React from 'react';
import clsx from 'clsx';
import Sprite from 'shared/ui/sprite';
import css from './color-palette.module.scss';

interface Props<T> {
    colors: T[];
    icon: string;
    className?: string;
    isActive: (color: T) => boolean;
    onChange: (color: T) => any;
    renderColor: (color: T) => string;
}

export const ColorPalette = function <T>({
    isActive,
    colors,
    icon,
    onChange,
    renderColor,
    className,
}: Props<T>) {
    return (
        <div className={clsx(css.root, className)}>
            <button className={clsx(css.color, css.color_default)}>
                <Sprite.Default icon={icon} />
            </button>
            {colors.map((color) => (
                <button
                    className={clsx(css.color, isActive(color) && css.active)}
                    onClick={() => onChange(color)}
                    key={renderColor(color)}
                    style={{ background: renderColor(color) }}
                />
            ))}
        </div>
    );
};
