import { useEffect, useRef } from 'react';
import { useAvailableOptions, useProduct } from 'entities/product';
import {
    FilterHelper,
    useFilterActions,
    useFilterState,
} from 'shared/providers/filter/context';
import {
    cartOrderToFilter,
    useCartService,
    useCartState,
} from 'widgets/cart/lib';

export const useRimInCart = () => {
    const product = useProduct();
    const { orders } = useCartState();

    return orders.find(
        (order) =>
            order.product[0].product_type === 'rim' &&
            order.product[0].entity.id === product.id
    );
};

export const useRimUpdate = () => {
    const filterState = useFilterState();
    const cartProduct = useRimInCart();
    const { cart } = useCartState();
    const { setFieldValues } = useFilterActions();
    const { updateOrder } = useCartService();
    const updaterRef = useRef(false);

    useEffect(() => {
        if (cartProduct && cart.data && updaterRef.current) {
            const entity = FilterHelper.updateRimEntity(
                cartProduct.product[0] as any,
                filterState
            );
            updateOrder(cartProduct.id, entity);
        }
        updaterRef.current = true;
    }, [filterState]);

    useEffect(() => {
        if (cartProduct) {
            setFieldValues(cartOrderToFilter(cartProduct));
            updaterRef.current = false;
        }
    }, [cartProduct]);
};
