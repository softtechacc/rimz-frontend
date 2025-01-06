import React from "react";
import css from "./filter-list.module.scss";
import clsx from "clsx";
import { FilterButton } from "../filter-button";

const temp = [
    'Monoblock',
    'AVID.1',
    'HF-4T (XQ11)',
    'R19',
    'PCD: 5х114,3',
    'Width: 9.5',
    'ET: 50',
];

interface Props {
    className?: string;
}

export const FilterList: React.FC<Props> = ({ className }) => {
    return (
        <div className={clsx(css.root, className)}>
            {temp.map((title) => <FilterButton title={title} key={title} />)}
        </div>
    );
};