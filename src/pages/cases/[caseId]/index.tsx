import React from 'react';
import { NextPage } from 'next';
import { QueryClient, dehydrate } from '@tanstack/react-query';
import { MainLayout } from 'shared/layouts';
import { ApiEnum } from 'shared/lib/enums/api.enum';
import { caseService } from 'shared/services';
import { withTranslationProvider } from 'app/providers/with-translation-provider';
import * as CasePageScreens from 'widgets/case-page-screens';
import { Footer } from 'widgets/footer';
import { Header } from 'widgets/header';
import { ICase } from 'shared/lib/types';
import css from './case-id.module.scss';

const CaseId: NextPage = () => {
    const caseData = CasePageScreens.useCase();

    return (
        <MainLayout title={caseData.title + " – Rimz | rimz.me"}>
            <Header />
            <CasePageScreens.Hero />
            <CasePageScreens.Content />
            <CasePageScreens.Controls />
            {/* <CasePageScreens.Circles /> */}
            <Footer />
        </MainLayout>
    );
};

export default CaseId;

export const getServerSideProps = withTranslationProvider(
    async (context) => {
        const caseId = context.query.caseId?.toString() || '';
        const queryClient = new QueryClient();

        await queryClient.prefetchQuery({
            queryKey: [ApiEnum.CASE_ITEM],
            queryFn: () => caseService.getById(caseId, context.locale),
        });

        const caseData = queryClient.getQueryData([ApiEnum.CASE_ITEM]) as ICase;

        if(!caseData) {
            return {
                props: {},
                redirect: {
                    permanent: false,
                    destination: '/cases'
                }
            }
        }

        await queryClient.prefetchQuery({
            queryKey: [ApiEnum.CASE_NEAR],
            queryFn: () => caseService.getNear(caseData.id)
        });

        return {
            props: {
                dehydratedState: dehydrate(queryClient),
            },
        };
    },
    ['cases']
);
