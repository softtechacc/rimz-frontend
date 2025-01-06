import React from 'react';
import { useRouter } from 'next/router';
import clsx from 'clsx';
import { getProductURL } from 'entities/product/lib';
import { IProductRim } from 'shared/lib/types';
import { getServerPath } from 'shared/lib/utils/file-server-path';
import { Product } from '../product';
import css from './product-list.module.scss';

interface Props {
    className?: string;
    preventDefaultClass?: boolean;
    data: IProductRim[];
    price: number;
    diameters: number[];
}

export const ProductList: React.FC<Props> = ({
    data,
    className,
    diameters,
    price,
    preventDefaultClass,
}) => {
    return (
        <div className={clsx(className, !preventDefaultClass && css.root)}>
            {data.map((item) => (
                <Product
                    diameters={diameters}
                    img={getServerPath(item.gallery[0]?.url)}
                    model={item.model}
                    url={getProductURL(item)}
                    basePrice={price + item.basePrice}
                    key={item.id + item.model}
                />
            ))}
        </div>
    );
};
