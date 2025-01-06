import React from 'react';
import clsx from 'clsx';
import Sprite from 'shared/ui/sprite';
import css from './button.module.scss';

type IVariant = 'default' | 'black' | 'black-outlined' | 'white-outlined';

interface AnchorProps {
    component?: "a";
    href: string;
    type?: string;
    target?: "_blank";
}

interface ButtonProps {
    component?: "button";
    type?: "button" | "submit";
    disabled?: boolean;
}

type Props = {
    text: string;
    variant?: IVariant;
    className?: string;
    icon?: string;
    onClick?: () => void;
} & (AnchorProps | ButtonProps);

export const Button: React.FC<Props> = ({
    text,
    className,
    icon,
    component: Tag = "button",
    variant = 'default',
    type = "button",
    ...props
}) => {

    return (
        <Tag
            {...props}
            type={(Tag === "button" ? type : undefined) as any}
            className={clsx(css.button, css['button_' + variant], className)}
        >
            {text}
            {icon &&
                (icon.startsWith('/img') ? (
                    <img src={icon} alt="" />
                ) : (
                    <Sprite.Default icon={icon} />
                ))}
        </Tag>
    );
};
