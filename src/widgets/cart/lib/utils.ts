import { IOrder } from 'shared/lib/types';

/* Orders */
export const getOrderPrice = (data: IOrder) => {
    const product = data.product[0];

    let price = product.entity.basePrice;
    let services = 0;

    if (product.product_type === 'rim') {
        price += product.diameter.price;

        services += product.services.reduce((sum, item) => sum + item.price, 0);
    }

    return {
        price: price * product.count,
        all: services + (price * product.count),
        services,
    };
};

export const getOrderBasePrice = (data: IOrder) => {
    const product = data.product[0];

    let price = product.entity.basePrice;

    if(product.product_type === "rim") {
        return product.diameter.price + price;
    }

    return product.entity.basePrice;
}

export const cartOrderToFilter = (data: IOrder) => {
    const product = data.product[0];

    if (product.product_type === 'rim') {
        return {
            color: product.color.id,
            diameter: product.diameter.id,
            count_wheels: product.count,
            services: product.services.map((service) => service.id),
            type: product.type,
        };
    }

    return {}

    // return {
    //     color: product.color,
    //     count_wheels: product.count,
    // };
};
