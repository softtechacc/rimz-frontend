import React, { useState } from 'react';
import { NextPage } from 'next';
import { QueryClient, dehydrate } from '@tanstack/react-query';
import { MainLayout } from 'shared/layouts';
import { ApiEnum } from 'shared/lib/enums/api.enum';
import { caseService } from 'shared/services';
import { withTranslationProvider } from 'app/providers/with-translation-provider';
import * as CaseScreens from 'widgets/cases-screens';
import { ICasesFilter } from 'widgets/cases-screens';
import { Footer } from 'widgets/footer';
import { Header } from 'widgets/header';
import css from './cases.module.scss';
import qs from 'qs';

const Cases: NextPage = () => {
    const context = useState<ICasesFilter>({
        brand: null,
        model: null,
    });
    return (
        <MainLayout title="Cases – Rimz | rimz.me">
            <Header />
            <CaseScreens.CasesFilterContext.Provider value={context}>
                <CaseScreens.Hero />
                <CaseScreens.Cases />
            </CaseScreens.CasesFilterContext.Provider>
            {/* <CaseScreens.Circles /> */}
            <Footer />
        </MainLayout>
    );
};

export default Cases;

export const getServerSideProps = withTranslationProvider(
    async (context) => {
        const queryClient = new QueryClient();

        const query = qs.stringify({ _limit: 100, orderBy: { createdAt: "ASC" } });

        await queryClient.prefetchInfiniteQuery({
            queryKey: [ApiEnum.CASES_LIST, query],
            queryFn: () => caseService.getAll(query),
            initialPageParam: 1,
        });

        return {
            props: {
                dehydratedState: dehydrate(queryClient),
            },
        };
    },
    ['cases']
);
