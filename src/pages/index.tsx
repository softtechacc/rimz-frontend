import { useEffect } from 'react';
import { QueryClient, dehydrate } from '@tanstack/react-query';
import { MainLayout } from 'shared/layouts';
import { ApiEnum } from 'shared/lib/enums/api.enum';
import { useDefTranslation } from 'shared/lib/utils/translations';
import {
    caseService,
    generalService,
    productRimService,
} from 'shared/services';
import { withTranslationProvider } from 'app/providers/with-translation-provider';
import { Footer } from 'widgets/footer';
import { Header } from 'widgets/header';
import * as HomeScreens from 'widgets/home-screens';
import { Preloader } from 'widgets/preloader';
import css from './home.module.scss';

const Home = () => {
    const [t] = useDefTranslation();

    useEffect(() => {
        document.documentElement.classList.add('smooth-scroll');
        return () => document.documentElement.classList.remove('smooth-scroll');
    }, []);

    return (
        <MainLayout
            className={`${css.root} dark-home`}
            description={t('homePage.meta.description')}
            title={t('homePage.meta.title')}
            image="https://rimz.me/img/icons/logo-black.svg"
            id="home"
        >
            {/* <Preloader /> */}
            <div className={css.header}>
                <Header theme="dark" />
            </div>
            <HomeScreens.Hero />
            <HomeScreens.Trusted />
            <HomeScreens.About />
            <HomeScreens.Advantages />
            <HomeScreens.Product />
            {/* <HomeScreens.Circles /> */}
            <HomeScreens.Cases />
            {/* <HomeScreens.Customization /> */}
            <HomeScreens.HighTech />
            <HomeScreens.Faq />
            <HomeScreens.TrustedLight />
            <Footer fixedTheme="black" />
        </MainLayout>
    );
};

export default Home;

export const getServerSideProps = withTranslationProvider(async (context) => {
    const queryClient = new QueryClient();

    await queryClient.prefetchQuery({
        queryKey: [ApiEnum.HOME_CASES],
        queryFn: () =>
            caseService.getAll(
                '_limit=12&orderBy[createdAt]=DESC',
                context.locale
            ),
    });

    await queryClient.prefetchQuery({
        queryKey: [ApiEnum.HOME_PRODUCTS, null],
        queryFn: () =>
            productRimService.getAll(
                '_limit=8&orderBy[createdAt]=DESC',
                context.locale
            ),
    });

    await queryClient.prefetchQuery({
        queryKey: [ApiEnum.HOME_GENERAL],
        queryFn: () => generalService.getOne(context.locale),
    });

    await queryClient.prefetchQuery({
        queryKey: [ApiEnum.OUR_PRODUCTS],
        queryFn: () => productRimService.getOurPoruducts(),
    });

    await queryClient.prefetchQuery({
        queryKey: [ApiEnum.AVAILABLE_OPTIONS],
        queryFn: () => productRimService.getAvailableOptions(context.locale),
    });

    return {
        props: {
            dehydratedState: dehydrate(queryClient),
        },
    };
});
