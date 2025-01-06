import { useContext, useEffect, useRef, useState } from 'react';
import Cookies from 'js-cookie';
import { ThemeContext } from './context';
import { ITheme, ThemeEnum } from './types';

export const useThemeActions = () => {
    const { state, setState } = useContext(ThemeContext);

    const switchToDark = () => {
        if (state !== 'dark') {
            setState('dark');
            Cookies.set('theme', 'dark');
        }
    };

    const switchToLight = () => {
        if (state !== 'light') {
            setState('light');
            Cookies.set('theme', 'light');
        }
    };

    const toggleTheme = () => {
        if (state === 'dark') switchToDark();
        else switchToLight();
    };

    return { switchToDark, switchToLight, toggleTheme };
};

export const useThemeState = () => useContext(ThemeContext).state;

export const useInitialTheme = () => {
    const [state, setState] = useState<ITheme>(
        (Cookies.get('theme') as any) || 'light'
    );

    return { state, setState };
};
