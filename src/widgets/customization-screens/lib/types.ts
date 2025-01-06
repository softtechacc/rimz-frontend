import { IFileObject } from "shared/lib/types";

export enum CustomizeEnum {
    SELECT_CAR_MODAL = "SCM"
}

export interface ICustomizationView {
    bodyColor: string;
    views: {
        rimColor: string;
        images: IFileObject[];
    }[];
}