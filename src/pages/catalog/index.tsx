import React from 'react';
import { NextPage } from 'next';
import { QueryClient, dehydrate } from '@tanstack/react-query';
import qs from 'qs';
import { MainLayout } from 'shared/layouts';
import { ApiEnum } from 'shared/lib/enums/api.enum';
import { productRimService } from 'shared/services';
import { carService } from 'shared/services/car.service';
import { withTranslationProvider } from 'app/providers/with-translation-provider';
import * as CatalogScreens from 'widgets/catalog-screens';
import { searchToQuery } from 'widgets/catalog-screens';
import { Footer } from 'widgets/footer';
import { Header } from 'widgets/header';
import css from './catalog.module.scss';
import { useLocale } from 'shared/lib/hooks/use-locale';
import { useDefTranslation } from 'shared/lib/utils/translations';

const Catalog: NextPage = () => {
    const { getLocaleLink } = useLocale();
    const [t] = useDefTranslation();
    return (
        <MainLayout 
            className={css.root} 
            url={getLocaleLink("/catalog")}
            description={t('catalogPage.meta.description')}
            ogTitle={t('catalogPage.meta.title')}
            title="Catalog"
            image="https://rimz.me/img/icons/logo-black.svg"
        >
            <Header />
            <CatalogScreens.Layout />
            <Footer />
        </MainLayout>
    );
};

export default Catalog;

export const getServerSideProps = withTranslationProvider(async (context) => {
    const queryClient = new QueryClient();

    const query = searchToQuery(context.query);
    const brandName = qs.parse(query).brand;

    await queryClient.prefetchQuery({
        queryKey: [ApiEnum.CATALOG_CAR, brandName],
        queryFn: () =>
            carService.getCarByBrandAndModel(qs.stringify({ brandName })),
    });

    await queryClient.prefetchQuery({
        queryKey: [ApiEnum.AVAILABLE_OPTIONS],
        queryFn: () => productRimService.getAvailableOptions(),
    });

    await queryClient.prefetchQuery({
        queryKey: [ApiEnum.PRODUCT_CATALOG, query],
        queryFn: () => productRimService.getAll(query),
    });

    return {
        props: {
            dehydratedState: JSON.parse(JSON.stringify(dehydrate(queryClient))),
        },
    };
});
