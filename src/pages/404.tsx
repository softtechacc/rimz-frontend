import React, { useEffect } from 'react';
import { GetStaticProps } from 'next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import clsx from 'clsx';
import { MainLayout } from 'shared/layouts';
import { Theme } from 'shared/lib/enums';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { useThemeState } from 'shared/providers/theme';
import Sprite from 'shared/ui/sprite';
import css from './404.module.scss';
import Link from 'next/link';

export default function NotFound() {
    const [t] = useDefTranslation();
    const theme = useThemeState();

    return (
        <MainLayout title="404" className={css.root}>

            <div className={css.content}>
                <h2 className={clsx(css.subtitle, Theme.TEXT)}>
                    {t('notFoundPage.notFound')}
                </h2>
                <p className={css.text}>{t('notFoundPage.text')}</p>
                <Link prefetch={false} className={css.goToMain} href="/">
                    {t('notFoundPage.goToMain')}
                    <Sprite.Default icon="arrow-right" />
                </Link>
            </div>
        </MainLayout>
    );
}

export const getStaticProps: GetStaticProps = async (context) => {
    const translation = await serverSideTranslations(context.locale!);
    return { props: { ...translation } };
};
