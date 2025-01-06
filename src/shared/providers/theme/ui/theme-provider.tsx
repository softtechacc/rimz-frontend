import React, { useEffect } from 'react';
import { AppProps } from 'next/app';
import { ThemeContext } from '../context/context';
import { ThemeEnum } from '../context/types';
import Cookies from 'js-cookie';
import { useInitialTheme } from '../context';

interface Props {
    children?: React.ReactNode;
}

export const ThemeProvider: React.FC<Props> = ({ children }) => {
    const state = useInitialTheme();

    useEffect(() => {
        const isDarkTheme =
            document.documentElement.classList.contains(ThemeEnum.DARK) ||
            Cookies.get('theme') === 'dark';

        if (isDarkTheme) {
            state.setState('dark');
        }
    }, []);

    useEffect(() => {
        document.documentElement.classList.remove(ThemeEnum.DARK);
        document.documentElement.classList.remove(ThemeEnum.LIGHT);

        document.documentElement.classList.add(
            state.state === 'dark' ? ThemeEnum.DARK : ThemeEnum.LIGHT
        );
    }, [state]);

    return (
        <ThemeContext.Provider value={state}>{children}</ThemeContext.Provider>
    );
};

export const withThemeProvider =
    (component: (props: AppProps) => JSX.Element) => (props: AppProps) => {
        return <ThemeProvider>{component(props)}</ThemeProvider>;
    };
