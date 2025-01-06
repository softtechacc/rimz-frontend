import { IProductRimCap } from './../../../lib/types/product-rim-cap.types';
import { IOrderRimCap } from './../../../lib/types/cart.type';
import { Optionally } from './../../../ui/marquee/types';
import { IOrder, IOrderRim } from 'shared/lib/types/cart.type';
import { IProductRim } from 'shared/lib/types/product-rim.type';
import { IFilter } from './types';

export const FilterHelper = {

    updateEntity(product: IProductRim, filter: IFilter) {
        const entity: Record<string, any> = {
            product_rim: {
                product: [product.id],
                services: filter.services,
                count: filter.count_wheels,
                diameter: filter.diameter,
                // type: filter.type,
                color: filter.color,
            },
        };

        if (filter.rimCap) {
            entity.product_cap = {
                product: [filter.rimCap.productId],
                color: filter.rimCap.color,
                count: filter.count_wheels,
            };
        }

        return entity;
    },

    /* Orders */

    createRimEntity(product: IProductRim, filter: IFilter, cartId: number) {
        const entity: Record<string, any> = {
            product: [
                {
                    entity: {
                        disconnect: [],
                        connect: [{ id: product.id }],
                    },
                    services: {
                        disconnect: [],
                        connect: filter.services.map((serviceId) => ({
                            id: serviceId,
                        })),
                    },
                    __component: 'cart.product-rim',
                    count: filter.count_wheels,
                    diameter: filter.diameter,
                    // type: filter.type!.id,
                    color: filter.color,
                },
            ],
            cart: {
                disconnect: [],
                connect: [{ id: cartId }],
            },
        };

        return entity;
    },

    createRimCapEntity(product: IProductRimCap, filter: Optionally<IFilter>, cartId: number) {
        const entity: Record<string, any> = {
            product: [
                {
                    entity: {
                        disconnect: [],
                        connect: [{ id: product.id }],
                    },
                    __component: 'cart.product-cap',
                    count: filter.count_wheels,
                },
            ],
            cart: {
                disconnect: [],
                connect: [{ id: cartId }],
            },
        };

        return entity;
    },

    updateRimEntity(product: IOrderRim, filter?: Optionally<IFilter>) {
        const entity: Record<string, any> = {
            product: [
                {
                    id: product.id,
                    entity: [product.entity.id],
                    __component: product.__component,
                    services:
                        filter?.services ||
                        product.services.map((item) => item.id),
                    count: filter?.count_wheels || product.count,
                    diameter: filter?.diameter || product.diameter,
                    type: filter?.type?.id || product.type?.id,
                    color: filter?.color || product.color,
                    product_type: 'rim',
                },
            ],
        };
        return entity;
    },

    updateRimCapEntity(product: IOrderRimCap, filter?: Optionally<IFilter>) {
        const entity: Record<string, any> = {
            product: [
                {
                    id: product.id,
                    entity: [product.entity.id],
                    __component: product.__component,
                    count: filter?.count_wheels || product.count,
                    product_type: 'rim-cap',
                },
            ],
        };

        return entity;
    },
};
