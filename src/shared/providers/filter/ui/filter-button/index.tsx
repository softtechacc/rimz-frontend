import React from "react";
import css from "./filter-button.module.scss";
import Sprite from "shared/ui/sprite";

interface Props {
    title: string;
}

export const FilterButton: React.FC<Props> = ({ title }) => {
    return (
        <button className={css.button}>
            {title}
            <Sprite.Default icon="close-mini" />
        </button>
    );
};