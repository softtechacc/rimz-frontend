import React from 'react';
import { Hero } from '../01-hero';
import { Sidebar } from '../02-sidebar';
import { SidebarModal } from '../02.01-sidebar-modal';
import { Content } from '../03-content';
import { FilterProvider } from 'shared/providers/filter';
import { MediaQuery } from 'shared/ui/media-query';
import { useCatalogInitialFilter } from 'widgets/catalog-screens/lib';
import css from './layout.module.scss';

export const Layout: React.FC = () => {
    const data = useCatalogInitialFilter();

    return (
        <FilterProvider data={data}>
            <div className={css.root}>
                <Hero />
                <div className="container">
                    <div className={css.row}>
                        <MediaQuery
                            size="min.lg"
                            children={
                                <aside className={css.sidebar}>
                                    <Sidebar />
                                </aside>
                            }
                        />
                        <div className={css.content}>
                            <Content />
                        </div>
                    </div>
                </div>
            </div>
            <MediaQuery size="max.lg" children={<SidebarModal />} />
        </FilterProvider>
    );
};
