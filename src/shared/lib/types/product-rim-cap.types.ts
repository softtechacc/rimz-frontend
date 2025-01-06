import { ITextLocale } from "./components";
import { IFileObject } from "./file";
import { IResponse } from "./global";

export interface IProductRimCap {
    id: number;
    title: ITextLocale;
    basePrice: number;
    gallery: IFileObject[];
    updatedAt: string;
    publishedAt: string;
    createdAt: string;
}

export type IProductRimCapList = IResponse<IProductRimCap>;