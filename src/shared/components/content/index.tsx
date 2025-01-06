import React from 'react';
import clsx from 'clsx';
import css from './content.module.scss';

interface Props {
    children: React.ReactNode;
    className?: string;
}

export const Content: React.FC<Props> = ({ children, className }) => {
    return <div className={clsx(css.content, className)}>{children}</div>;
};
