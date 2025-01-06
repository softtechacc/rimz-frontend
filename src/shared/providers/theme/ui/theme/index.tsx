import React from 'react';
import { useThemeActions, useThemeState } from '../../context';
import clsx from 'clsx';
import { useDefTranslation } from 'shared/lib/utils/translations';
import Sprite from 'shared/ui/sprite';
import css from './theme.module.scss';

interface Props {
    className?: string;
}

export const Theme: React.FC<Props> = ({ className }) => {
    const [t] = useDefTranslation();
    const { switchToDark, switchToLight } = useThemeActions();
    const theme = useThemeState();

    return (
        <div className={clsx(css.root, className)}>
            <div className={css.themes}>
                <button
                    className={clsx(
                        css.themes_btn,
                        theme === 'light' && css.active
                    )}
                    onClick={switchToLight}
                >
                    {t('theme.lightMode')}
                    <Sprite.Default icon="sun" />
                </button>
                <button
                    className={clsx(
                        css.themes_btn,
                        theme === 'dark' && css.active
                    )}
                    onClick={switchToDark}
                >
                    {t('theme.darkMode')}
                    <Sprite.Default icon="moon" />
                </button>
            </div>
        </div>
    );
};
