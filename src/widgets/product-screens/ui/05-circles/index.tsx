import React from 'react';
import { CirclesWithAnimation } from 'shared/components/@parts/circles-with-animation';
import { useThemeState } from 'shared/providers/theme';
import css from './circles.module.scss';

export const Circles: React.FC = () => {
    const theme = useThemeState();
    return (
        <section className={css.root} id="circles">
            <CirclesWithAnimation theme={theme === "dark" ? "light" : "dark"} />
        </section>
    );
};
