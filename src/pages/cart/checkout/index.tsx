import React from 'react';
import { NextPage } from 'next';
import { QueryClient, dehydrate } from '@tanstack/react-query';
import { Invoice } from 'shared/components/@parts/invoice';
import { MainLayout } from 'shared/layouts';
import { ModalEnum } from 'shared/lib/enums';
import { ApiEnum } from 'shared/lib/enums/api.enum';
import { ICart } from 'shared/lib/types';
import { generalService } from 'shared/services';
import { Modal, useModal } from 'shared/ui/modal';
import { withTranslationProvider } from 'app/providers/with-translation-provider';
import * as CartScreens from 'widgets/cart-screens';
import { Footer } from 'widgets/footer';
import { Header } from 'widgets/header';
import css from './checkout.module.scss';

const Checkout: NextPage = () => {
    const { getModal, closeModal } = useModal();
    const reload = () => window.location.href = "/catalog";

    const handleClose = () => {
        closeModal(ModalEnum.INVOICE);
        reload();
    }

    return (
        <MainLayout className={css.root} title="Cart – Rimz | rimz.me">
            <Header />
            <CartScreens.Hero />
            <CartScreens.WithOrderForm>
                <CartScreens.Checkout />
            </CartScreens.WithOrderForm>
            <Footer />
            <Modal
                name={ModalEnum.INVOICE}
                onClose={reload}
                children={
                    getModal(ModalEnum.INVOICE)?.payload ? (
                        <Invoice
                            cart={getModal(ModalEnum.INVOICE)!.payload as ICart}
                            onClose={handleClose}
                        />
                    ) : null
                }
                className={css.invoiceModal}
            />
        </MainLayout>
    );
};

export default Checkout;

export const getServerSideProps = withTranslationProvider(async () => {
    const queryClient = new QueryClient();

    await queryClient.prefetchQuery({
        queryKey: [ApiEnum.STORES],
        queryFn: () => generalService.getStores(),
    });

    return {
        props: {
            dehydratedState: dehydrate(queryClient),
        },
    };
}, ['cart']);
