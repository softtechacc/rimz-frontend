import React from 'react';
import clsx from 'clsx';
import css from './socials.module.scss';

interface Props {
    theme?: 'light' | 'black';
    className?: string;
}

export const Socials: React.FC<Props> = ({ className, theme = 'light' }) => {
    return (
        <div className={clsx(css.socials, theme, className)}>
            <a
                className={css.socials_item}
                target="_blank"
                href="https://wa.me/37120708708"
            >
                WhatsApp
            </a>
            <span>/</span>
            <a
                className={css.socials_item}
                target="_blank"
                href="https://www.facebook.com/profile.php?id=61563496676889"
            >
                Facebook
            </a>
            <span>/</span>
            <a
                className={css.socials_item}
                target="_blank"
                href="https://www.instagram.com/rimz_forged_wheels/"
            >
                Instagram
            </a>
        </div>
    );
};
