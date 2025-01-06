import React, { useEffect } from 'react';
import { NextPage } from 'next';
import { useRouter } from 'next/router';
import { QueryClient, dehydrate } from '@tanstack/react-query';
import { useAvailableOptions, useProduct } from 'entities/product';
import queryString from 'qs';
import { MainLayout } from 'shared/layouts';
import { ApiEnum } from 'shared/lib/enums/api.enum';
import { IProductRim } from 'shared/lib/types';
import { executeOnReadyPage } from 'shared/lib/utils/browser';
import { FilterProvider } from 'shared/providers/filter';
import { productRimCapService, productRimService } from 'shared/services';
import { rimServiceService } from 'shared/services/rim-service.service';
import { withTranslationProvider } from 'app/providers/with-translation-provider';
import { Footer } from 'widgets/footer';
import { Header } from 'widgets/header';
import * as ProductScreens from 'widgets/product-screens';
import css from './product.module.scss';
import { useLocale } from 'shared/lib/hooks/use-locale';
import { getServerPath } from 'shared/lib/utils/file-server-path';
import { useDefTranslation } from 'shared/lib/utils/translations';

const Product: NextPage = () => {
    const { getLocaleLink } = useLocale();
    const product = useProduct();
    const { diameters } = useAvailableOptions();
    const [t] = useDefTranslation();

    useEffect(() => {
        executeOnReadyPage(() => productRimService.postView(product.id));
    }, []);

    return (
        <MainLayout 
            className={css.root} 
            title={product.model}
            url={getLocaleLink("/catalog/" + product.slug)}
            image={getServerPath(product.gallery[0]?.url)}
            keywords="R18, R19, R20, R21, R22, R23, R24"
            description={t('productPage.meta.description')}
            ogTitle={t('productPage.meta.title')}
        >
            <Header />
            <FilterProvider data={{ diameter: (diameters[2] || diameters[0])?.id }}>
                <ProductScreens.Hero />
                <ProductScreens.Forged />
                <ProductScreens.Popular />
                <ProductScreens.Gallery />
                {/* <ProductScreens.Circles /> */}
            </FilterProvider>
            <Footer />
        </MainLayout>
    );
};

export default Product;

export const getServerSideProps = withTranslationProvider(
    async (context) => {
        const queryClient = new QueryClient();
        const productId = context.query.productId?.toString() || '';

        await queryClient.prefetchQuery({
            queryKey: [ApiEnum.PRODUCT_ITEM],
            queryFn: () => productRimService.getById(productId),
        });

        const product = queryClient.getQueryData([
            ApiEnum.PRODUCT_ITEM,
        ]) as IProductRim;

        if (!product) {
            return {
                props: {},
                redirect: {
                    permanent: false,
                    destination: '/catalog',
                },
            };
        }

        const popularSearch = queryString.stringify({
            skipId: product.id,
            _limit: 8,
            orderBy: { views: 'DESC' },
        });

        await queryClient.prefetchQuery({
            queryKey: [ApiEnum.AVAILABLE_OPTIONS],
            queryFn: () => productRimService.getAvailableOptions(),
        });

        await queryClient.prefetchQuery({
            queryKey: [ApiEnum.PRODUCT_POPULAR],
            queryFn: () => productRimService.getAll(popularSearch),
        });

        await queryClient.prefetchQuery({
            queryKey: [ApiEnum.SERVICES],
            queryFn: () => rimServiceService.getAll(),
        });

        await queryClient.prefetchQuery({
            queryKey: [ApiEnum.RIM_CAP_CATALOG],
            queryFn: () =>
                productRimCapService.getAll('orderBy[createdAt]=DESC'),
        });

        return {
            props: {
                dehydratedState: dehydrate(queryClient),
            },
        };
    },
    ['product']
);
