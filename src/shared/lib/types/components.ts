import { IFileObject } from "./file";

export interface INavComp {
    name: string;
    text?: string;
    href: string;
}

export interface INavGroupComp {
    title: string;
    links: INavComp[];
}

export type ITextLocale = Record<string, string>;

export interface IColor {
    id: number;
    color_name: ITextLocale;
    color_type: ITextLocale;
    color_hex: string;
    image: IFileObject;
}

export interface IDiameter {
    id: number;
    r: number;
    price: number;
}

export interface IType {
    id: number;
    title_en: string;
    title_lv: string;
    title_ru: string;
}