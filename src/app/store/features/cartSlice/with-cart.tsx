import { useEffect } from "react";
import { useCartService } from "widgets/cart/lib";

interface Props {
    children: React.ReactNode;
}

export const WithCart = (props: Props) => {
    const { initFetchCart } = useCartService();

    useEffect(() => {
        initFetchCart()
    }, []);

    return props.children;
}