import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import clsx from 'clsx';
import DownArrowIcon from 'shared/icons/arrows/down-arrow.icon';
import { useClickOutside } from 'shared/lib/hooks/use-click-outside';
import css from './menu-locale.module.scss';

const initialLocales: Record<string, any> = {
    en: 'English',
    lv: 'Latviešu',
    ru: 'Русский',
};

export const MenuLocale: React.FC = () => {
    const { locale = 'en', locales = [] } = useRouter();
    const [active, setActive] = useState(false);
    const ref = useClickOutside(() => setActive(false));
    const router = useRouter();

    const handleToggle = () => setActive(!active);

    const handleLocale = (locale: string) =>
        (window.location.href = '/' + locale + router.asPath);

    return (
        <div className={clsx(css.root, active && css._active)} ref={ref}>
            <button 
                className={css.currentLocale} 
                onClick={handleToggle}
                data-button="locale"
            >
                {initialLocales[locale]}
                <DownArrowIcon />
            </button>

            {active && (
                <ul className={css.locales}>
                    {locales.map((item) => (
                        <li
                            className={clsx(
                                css.locales_item,
                                locale === item && css._active
                            )}
                            onClick={() => handleLocale(item)}
                            key={item}
                        >
                            <a
                                href={'/' + item + router.asPath}
                                onClick={(ev) => ev.preventDefault()}
                            >
                                {initialLocales[item]}
                            </a>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};
