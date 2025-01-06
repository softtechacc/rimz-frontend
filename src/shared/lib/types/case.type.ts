import { ICarBrand, ICarModel } from "./car.types";
import { IFileObject } from "./file";
import { IResponse } from "./global";
import { IProductRim } from "./product-rim.type";

export interface ICase {
    id: number;
    car_brand: ICarBrand;
    car_model: ICarModel;
    title: string;
    description: string;
    slug: string;
    tags: { name: string }[];
    image_main: IFileObject;
    image_product: IFileObject;
    image_cards: IFileObject[];
    gallery: IFileObject[];
    preview: IFileObject;
    product_rims?: IProductRim[];
    createdAt: string;
    updatedAt: string;
}

export interface ICaseNear {
    prev: ICase | null;
    next: ICase | null;
}

export type ICasesList = IResponse<ICase>; 