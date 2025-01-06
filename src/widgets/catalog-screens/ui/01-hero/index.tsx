import React from 'react';
import clsx from 'clsx';
import { Breadcrumbs } from 'shared/components/breadcrumbs';
import { Button } from 'shared/components/button';
import { ModalEnum, Theme } from 'shared/lib/enums';
import { useDefTranslation } from 'shared/lib/utils/translations';
import { FilterSort } from 'shared/providers/filter';
import { MediaQuery } from 'shared/ui/media-query';
import { useModal } from 'shared/ui/modal';
import { useCatalogRims } from 'widgets/catalog-screens/lib';
import css from './hero.module.scss';

export const Hero: React.FC = () => {
    const [c] = useDefTranslation();
    const { openModal } = useModal();
    const data = useCatalogRims();

    return (
        <section className={css.root} id="hero">
            <div className="container">
                <Breadcrumbs
                    links={[
                        { name: c('breadcrumbs.home'), href: '/' },
                        { name: c('breadcrumbs.catalog') },
                    ]}
                />

                <header className={css.header}>
                    <div className={css.header_left}>
                        <div className={css.header_row}>
                            <h1
                                className={clsx(css.title, Theme.TEXT_GRADIENT)}
                            >
                                {c('catalogPage.title')}
                            </h1>
                            <p className={css.products}>
                                {data?.meta?.total}{' '}
                                {c('catalogPage.products')}
                            </p>
                        </div>
                        <p className={css.text}>{c('catalogPage.text')}</p>
                    </div>

                    <div className={css.header_right}>
                        <MediaQuery
                            size="max.lg"
                            children={
                                <Button
                                    text={c('filters.filter')}
                                    onClick={() =>
                                        openModal(ModalEnum.SIDEBAR_FILTER)
                                    }
                                    variant="black"
                                />
                            }
                        />
                        <FilterSort />
                    </div>
                </header>
{/* 
                <MediaQuery
                    size="max.lg"
                    children={<FilterList className={css.filters} />}
                /> */}
            </div>
        </section>
    );
};
