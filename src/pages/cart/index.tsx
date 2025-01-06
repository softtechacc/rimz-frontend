import React from 'react';
import { NextPage } from 'next';
import { QueryClient, dehydrate } from '@tanstack/react-query';
import { MainLayout } from 'shared/layouts';
import { ApiEnum } from 'shared/lib/enums/api.enum';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { productRimService } from 'shared/services';
import { rimServiceService } from 'shared/services/rim-service.service';
import { withTranslationProvider } from 'app/providers/with-translation-provider';
import * as CartScreens from 'widgets/cart-screens';
import { Footer } from 'widgets/footer';
import { Header } from 'widgets/header';
import css from './cart.module.scss';

const Cart: NextPage = () => {
    const [t] = useDefTranslation();
    return (
        <MainLayout className={css.root} title={t('cartPage.page')}>
            <Header />
            <CartScreens.Hero />
            <CartScreens.Cart />
            <Footer />
        </MainLayout>
    );
};

export default Cart;

export const getServerSideProps = withTranslationProvider(async () => {
    const queryClient = new QueryClient();

    await queryClient.prefetchQuery({
        queryKey: [ApiEnum.SERVICES],
        queryFn: () => rimServiceService.getAll(),
    });

    await queryClient.prefetchQuery({
        queryKey: [ApiEnum.AVAILABLE_OPTIONS],
        queryFn: () => productRimService.getAvailableOptions(),
    });

    return {
        props: {
            dehydratedState: dehydrate(queryClient),
        },
    };
}, ['cart']);
