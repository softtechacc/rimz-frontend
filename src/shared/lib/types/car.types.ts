import { IResponse } from './global';
import { IFileObject } from "./file";
import { ITextLocale } from './components';

export interface ICarBrand {
    id: number;
    name: string;
    slug: string;
    icon: IFileObject;
    description: ITextLocale;
    product_rims: {
        count: number;
    }
    createdAt: string;
    updatedAt: string;
}

export interface ICarModel {
    id: number;
    name: string;
    slug: string;
    preview: IFileObject;
    createdAt: string;
    updatedAt: string;
}

export interface ICarGeneration {
    id: number;
    name: string;
    slug: string;
    year: number;
    preview?: IFileObject;
    createdAt: string;
    updatedAt: string;
}

export interface ICarDefault {
    car_brand: Omit<ICarBrand, 'description'>;
    car_model: ICarModel;
    // car_generation: ICarGeneration;
}

export interface ICarItem {
    brand?: ICarBrand | null;
    model?: ICarModel | null;
}

export type ICarBrandList = IResponse<ICarBrand>;
export type ICarModelList = IResponse<ICarModel>;
export type ICarGenerationList = IResponse<ICarGeneration>;