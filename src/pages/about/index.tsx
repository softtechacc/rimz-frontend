import React from 'react';
import { NextPage } from 'next';
import { MainLayout } from 'shared/layouts';
import { withTranslationProvider } from 'app/providers/with-translation-provider';
import { Footer } from 'widgets/footer';
import { Header } from 'widgets/header';
import * as AboutScreens from 'widgets/about-screens';
import { QueryClient, dehydrate } from '@tanstack/react-query';
import { ApiEnum } from 'shared/lib/enums/api.enum';
import { generalService } from 'shared/services';
import css from './about.module.scss';

const About: NextPage = () => {
    return (
        <MainLayout className={css.root} title='About – Rimz | rimz.me'>
            <Header />
            <AboutScreens.Hero />
            <AboutScreens.About />
            <AboutScreens.Gallery />
            {/* <AboutScreens.Team /> */}
            <AboutScreens.Trusted />
            <AboutScreens.Contact />
            <Footer />
        </MainLayout>
    );
};

export default About;

export const getServerSideProps = withTranslationProvider(
    async () => {
        const queryClient = new QueryClient();

        await queryClient.prefetchQuery({
            queryKey: [ApiEnum.STORES],
            queryFn: () => generalService.getStores()
        });

        return { 
            props: {
                dehydratedState: dehydrate(queryClient)
            } 
        }
    },
    ['about']
);
