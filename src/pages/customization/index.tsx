import React from 'react';
import { NextPage } from 'next';
import { QueryClient, dehydrate } from '@tanstack/react-query';
import qs from 'qs';
import { MainLayout } from 'shared/layouts';
import { ApiEnum } from 'shared/lib/enums/api.enum';
import { ICarDefault } from 'shared/lib/types/car.types';
import { customizationService, productRimService } from 'shared/services';
import { carService } from 'shared/services/car.service';
import { withTranslationProvider } from 'app/providers/with-translation-provider';
import * as CustomizationScreens from 'widgets/customization-screens';
import { CustomizeProvider } from 'widgets/customization-screens/lib/context';
import { useCustomizeInitial } from 'widgets/customization-screens/lib/hooks/use-customize-initial';
import { Header } from 'widgets/header';
import css from './customization.module.scss';

const Customization: NextPage = () => {
    const initial = useCustomizeInitial();

    return (
        <MainLayout className={css.root} title="Customization – Rimz | rimz.me">
            <Header />
            <CustomizeProvider params={initial}>
                <CustomizationScreens.Layout />
            </CustomizeProvider>
        </MainLayout>
    );
};

export default Customization;

export const getServerSideProps = withTranslationProvider(async (context) => {
    const queryClient = new QueryClient();

    await queryClient.prefetchQuery({
        queryKey: [ApiEnum.CAR_DEFAULT],
        queryFn: () => carService.getDefaultCar(),
    });

    const carData = queryClient.getQueryData<ICarDefault>([
        ApiEnum.CAR_DEFAULT,
    ]);

    if (!carData) {
        return {
            redirect: {
                permanent: false,
                destination: '/catalog',
            },
        };
    }

    /* Get customization list */
    const customizationString = qs.stringify({
        _limit: 50,
        model: carData.car_model.slug,
    });

    await queryClient.prefetchInfiniteQuery({
        queryKey: [ApiEnum.CUSTOMIZE, customizationString],
        queryFn: () => customizationService.getAll(customizationString),
        initialPageParam: 1,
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
}, []);
