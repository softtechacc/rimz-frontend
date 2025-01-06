import { IColor, IDiameter, IType } from "./components";
import { IProductRimCap } from "./product-rim-cap.types";
import { IProductRim } from "./product-rim.type";
import { IRimService } from "./rim-service.types";

export interface ICart {
    id: number;
    activity: string;
    slug: string;
    orders: IOrder[];
    status: "ordering" | "pay" | "complete";
    email: string | null;
    name: string | null;
    phoneNumber: string | null;
    updatedAt: string;
    createdAt: string;
}

export interface PayCard {
    card_number: string;
    holder_name: string;
    card_date: string;
    card_cvc: string;
}

export interface IOrderRim {
    id: number;
    entity: IProductRim;
    __component: 'cart.product-rim';
    product_type: "rim";
    services: IRimService[];
    diameter: IDiameter;
    color: IColor;
    type: IType;
    count: number;
}

export interface IOrderRimCap {
    id: number;
    __component: 'cart.product-cap';
    entity: IProductRimCap;
    product_type: "rim-cap";
    count: number;
}

export interface IOrder {
    id: number;
    product: (IOrderRim | IOrderRimCap)[];
    updatedAt: string;
    createdAt: string;
}