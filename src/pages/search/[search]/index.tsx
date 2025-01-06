import React from 'react';
import { NextPage } from 'next';
import { QueryClient, dehydrate } from '@tanstack/react-query';
import qs from 'qs';
import { MainLayout } from 'shared/layouts';
import { ApiEnum } from 'shared/lib/enums/api.enum';
import { FilterProvider } from 'shared/providers/filter';
import { productRimService } from 'shared/services';
import { withTranslationProvider } from 'app/providers/with-translation-provider';
import { Footer } from 'widgets/footer';
import { Header } from 'widgets/header';
import * as SearchScreens from 'widgets/search-screens';
import css from './search.module.scss';

const Search: NextPage = () => {
    return (
        <MainLayout className={css.root} title="Search – Rimz | rimz.me">
            <Header />
            <FilterProvider>
                <SearchScreens.Hero />
                <SearchScreens.Results />
            </FilterProvider>
            <Footer />
        </MainLayout>
    );
};

export default Search;

export const getServerSideProps = withTranslationProvider(
    async (context) => {
        const queryClient = new QueryClient();

        const rimsQuery = qs.stringify({
            search: context.params!.search,
            _limit: 12,
            orderBy: { views: 'DESC', createdAt: 'DESC' },
        });

        await queryClient.prefetchQuery({
            queryKey: [ApiEnum.SEARCH_RIMS, rimsQuery],
            queryFn: () => productRimService.getAll(rimsQuery, context.locale),
        });

        await queryClient.prefetchQuery({
            queryKey: [ApiEnum.AVAILABLE_OPTIONS],
            queryFn: () =>
                productRimService.getAvailableOptions(context.locale),
        });

        return {
            props: {
                dehydratedState: dehydrate(queryClient),
            },
        };
    },
    ['search']
);
