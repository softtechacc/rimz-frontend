import { ICarBrand } from "./car.types";
import { ICase } from "./case.type";
import { IColor, IDiameter, ITextLocale, IType } from "./components";
import { IFileObject } from "./file";
import { IResponse } from "./global";

export interface IProductRim {
    id: number;
    model: string;
    slug: string;
    gallery: IFileObject[];
    basePrice: number;
    case?: ICase;
    car_brands?: ICarBrand[];
    publishedAt: string;
    updatedAt: string;
    createdAt: string;
}

export type IProductRimList = IResponse<IProductRim>;

export interface IColorPalette {
    name: string;
    type: string;
    images: IFileObject[];
    color_hex?: string;
    color_image?: IFileObject;
}

export interface IProductAvailableOptions {
    type: IType[];
    diameters: IDiameter[];
    colors: IColor[];
}

export interface IProductOurs {
    modular: IProductRim[];
    monoblock: IProductRim[];
    all_design: IProductRim[];
}