import React, { useEffect } from 'react';
import { ProductList, useAvailableOptions } from 'entities/product';
import { Paginate } from 'shared/components/paginate';
import {
    useFilterActions,
    useFilterState,
} from 'shared/providers/filter/context';
import { useCatalogRims } from 'widgets/catalog-screens/lib';
import css from './content.module.scss';

export const Content: React.FC = () => {
    const data = useCatalogRims();
    const { setFieldValue } = useFilterActions();
    const { diameters } = useAvailableOptions();
    const { diameter, page } = useFilterState();

    useEffect(() => {
        document.documentElement.scrollIntoView({
            block: 'start',
            behavior: 'smooth',
        });
    }, [page]);

    return (
        <div className={css.root}>
            <ProductList
                className={css.productList}
                data={data?.results || []}
                diameters={diameters.map((item) => item.r)}
                price={
                    diameters.find((d) => d.r === diameter)?.price ||
                    diameters[0]?.price ||
                    0
                }
                preventDefaultClass
            />
            <Paginate
                className={css.paginate}
                initialPage={page}
                forcePage={page}
                pageCount={data?.meta.pageCount || 1}
                onChangePage={(page) => setFieldValue('page', page)}
            />
        </div>
    );
};
