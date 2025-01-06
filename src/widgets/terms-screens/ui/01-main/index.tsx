import React from 'react';
import { Breadcrumbs } from 'shared/components/breadcrumbs';
import { Theme } from 'shared/lib/enums';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { Content } from 'shared/components/content';
import { termsData } from 'widgets/terms-screens/lib';
import { useLocale } from 'shared/lib/hooks/use-locale';
import css from './main.module.scss';

export const Main: React.FC = () => {
    const [t] = useDefTranslation();
    const { locale } = useLocale();

    return (
        <main className={css.main}>
            <div className="container">
                <Breadcrumbs
                    className={css.breadcrumbs}
                    links={[
                        { name: t('breadcrumbs.home'), href: '/' },
                        { name: t('breadcrumbs.terms') },
                    ]} 
                />
                <div className={css.header}>
                    <h1 className={css.title}>
                        <span>Rimz</span>
                        <span className={Theme.TEXT}>{t('breadcrumbs.terms')}</span>
                    </h1>
                </div>
                <div className={css.content}>
                    <Content>
                        {termsData["en"]}
                    </Content>
                </div>
            </div>
        </main>
    );
};
