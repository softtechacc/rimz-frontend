import { IProductRim } from "shared/lib/types";

export const getProductURL = (product: IProductRim) => 
    `/catalog/` + product.slug