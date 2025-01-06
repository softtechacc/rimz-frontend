import React from "react";
import css from "./circle-content.module.scss";
import clsx from "clsx";

interface Props {
    children: React.ReactNode;
    className?: string;
    classNameCircle?: string;
}

export const CircleContent: React.FC<Props> = ({
    children,
    className,
    classNameCircle
}) => {
    return (
        <div className={clsx(css.root, className)}>
            <div className={clsx(css.circle, classNameCircle)}>
                <div className={css.content}>
                    {children}
                </div>
            </div>
        </div>
    );
};