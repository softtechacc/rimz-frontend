import { IProductRim } from "shared/lib/types";
import { ICustomization } from "shared/lib/types/customization.types";

interface IPanoramaColor {
    color: string;
    item: ICustomization;
}

export function getPanoramaColors(values: ICustomization[], selected: ICustomization | null) {
    const body: IPanoramaColor[] = [];
    const rims: IPanoramaColor[] = [];

    for(const value of values) {
        if(!selected || !value.product_rim || value.product_rim.id !== selected?.product_rim?.id) {
            continue;
        }
        if(body.findIndex((item) => item.color === value.car_color_hex) === -1) {
            body.push({
                color: value.car_color_hex,
                item: value
            });
        }
        if(selected.car_color_hex !== value.car_color_hex) {
            continue;
        }

        if(rims.findIndex((item) => item.color === value.product_rim_color?.color_hex) === -1) {
            rims.push({
                color: value.product_rim_color?.color_hex || "",
                item: value
            });
        }
    }

    return { body, rims };
}