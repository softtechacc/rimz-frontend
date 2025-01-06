import React from "react";
import css from "./circle-diameter.module.scss";
import clsx from "clsx";

interface Props {
    value: number;
    className?: string;
}

export const CircleDiameter: React.FC<Props> = ({ value, className }) => {
    return (
        <span className={clsx(css.root, className)}>
            <span className={css.value}>
                {value}
                <span className={css.dots} />
            </span>
        </span>
    );
};