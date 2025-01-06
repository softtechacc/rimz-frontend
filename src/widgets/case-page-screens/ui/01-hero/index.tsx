import React from 'react';
import clsx from 'clsx';
import { Breadcrumbs } from 'shared/components/breadcrumbs';
import { Theme } from 'shared/lib/enums';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { useCase } from 'widgets/case-page-screens';
import css from './hero.module.scss';
import { useLocale } from 'shared/lib/hooks/use-locale';
import dayjs from 'dayjs';

export const Hero: React.FC = () => {
    const [c] = useDefTranslation();
    const caseData = useCase();
    const { locale } = useLocale()

    return (
        <section className={css.root} id="hero">
            <div className="container">
                <Breadcrumbs
                    links={[
                        { name: c('breadcrumbs.home'), href: '/' },
                        { name: c('breadcrumbs.cases'), href: '/cases' },
                        { name: c('breadcrumbs.casesDetail') },
                    ]}
                />

                <div className={css.content}>
                    <p className={css.date}>
                        {dayjs(caseData.createdAt).locale(locale).format('DD MMMM YYYY')}
                    </p>
                    <h1 className={clsx(css.title, Theme.TEXT)}>
                        {caseData.car_brand?.name} {caseData.car_model?.name}
                    </h1>
                    <p className={css.text}>
                        {caseData.car_brand.description?.[locale]}
                    </p>
                    <ul className={css.list}>
                        {caseData.tags.map((item) => (
                            <li className={css.list_item} key={item.name}>
                                {item.name}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
};
