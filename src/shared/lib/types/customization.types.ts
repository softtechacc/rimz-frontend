import { ICarBrand, ICarGeneration, ICarModel } from "./car.types";
import { IColor } from "./components";
import { IFileObject } from "./file";
import { IResponse } from "./global";
import { IProductRim } from "./product-rim.type";

export interface ICustomization {
    id: number;
    car_brand: Omit<ICarBrand, 'description'>;
    car_model: ICarModel;
    car_generation: ICarGeneration;
    car_color_hex: string;
    product_rim_color?: IColor;
    product_rim?: IProductRim;
    images: IFileObject[];
    createdAt: string;
    updatedAt: string;
}

export type ICustomizationResponse = IResponse<ICustomization>;