export type ITheme = "light" | "dark";

export type IThemeContext = {
    state: ITheme;
    setState: (data: ITheme) => void;
}

export enum ThemeEnum {
    DARK = "dark-theme",
    LIGHT = "light-theme"
}