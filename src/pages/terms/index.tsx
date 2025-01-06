import React, { useEffect } from 'react';
import { NextPage } from 'next';
import { MainLayout } from 'shared/layouts';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { withTranslationProvider } from 'app/providers/with-translation-provider';
import { Footer } from 'widgets/footer';
import { Header } from 'widgets/header';
import * as TermsScreens from 'widgets/terms-screens';
import css from './terms.module.scss';

const Terms: NextPage = () => {
    const [t] = useDefTranslation();
    
    useEffect(() => {
        document.documentElement.classList.add('smooth-scroll');
        return () => document.documentElement.classList.remove("smooth-scroll");
    }, []);

    return (
        <MainLayout className={css.root} title={t('breadcrumbs.terms') + " – Rimz | rimz.me"}>
            <Header />
            <TermsScreens.Main />
            <Footer />
        </MainLayout>
    );
};

export default Terms;

export const getServerSideProps = withTranslationProvider(async () => {
    return {
        props: {},
    };
}, []);
